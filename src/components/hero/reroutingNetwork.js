// Simulation and drawing for the hero's background scene: a small network that loses a
// link every few seconds while packets already in flight detour around it.
// Kept free of React so the behaviour can be reasoned about (and tested) on its own.

const NEIGHBOURS_PER_NODE = 3;
const LINK_DOWN_SECONDS = 7;
const SECONDS_BETWEEN_DROPS = 4.5;
const SECONDS_BETWEEN_PACKETS = 0.9;
const TRAIL_LENGTH = 10;
const FLASH_SECONDS = 1;

const edgeKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);

// Deterministic so the layout is identical on every visit and every resize.
const seededRandom = (seed) => {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
};

const placeNodes = (width, height, region, density) => {
  const random = seededRandom(11);
  const x0 = region.left * width;
  const y0 = region.top * height;
  const regionWidth = (region.right - region.left) * width;
  const regionHeight = (region.bottom - region.top) * height;
  const target = Math.round(density * (width < 700 ? 0.55 : 1));
  const cols = Math.max(3, Math.round(Math.sqrt((target * regionWidth) / Math.max(regionHeight, 1))));
  const rows = Math.max(2, Math.ceil(target / cols));
  const cellWidth = regionWidth / cols;
  const cellHeight = regionHeight / rows;
  const nodes = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      nodes.push({
        x: x0 + (col + 0.5 + (random() - 0.5) * 0.7) * cellWidth,
        y: y0 + (row + 0.5 + (random() - 0.5) * 0.7) * cellHeight,
      });
    }
  }
  return nodes;
};

const connectNearest = (nodes) => {
  const edges = [];
  const adjacency = nodes.map(() => []);
  const seen = new Set();
  nodes.forEach((node, i) => {
    const nearest = nodes
      .map((other, j) => [j, Math.hypot(node.x - other.x, node.y - other.y)])
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, NEIGHBOURS_PER_NODE);
    for (const [j, length] of nearest) {
      const key = edgeKey(i, j);
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ a: i, b: j, key });
      adjacency[i].push([j, length]);
      adjacency[j].push([i, length]);
    }
  });
  return { edges, adjacency };
};

export class ReroutingNetwork {
  constructor(width, height, region, density) {
    this.width = width;
    this.height = height;
    this.nodes = placeNodes(width, height, region, density);
    Object.assign(this, connectNearest(this.nodes));
    this.pickEndpoints(region);
    this.droppedUntil = new Map();
    this.packets = [];
    this.flashes = [];
    this.time = 0;
    this.nextDropAt = 1.5;
    this.nextPacketAt = 0;
    this.sendOutbound = true;
    this.route = this.shortestPath(this.start, this.end) || [];
  }

  // Endpoints sit at the far left and far right, near the vertical middle of the region.
  pickEndpoints(region) {
    const middleY = ((region.top + region.bottom) / 2) * this.height;
    const score = (node, direction) => direction * node.x - Math.abs(node.y - middleY) * 0.6;
    const best = (direction) =>
      this.nodes.reduce(
        (bestIndex, node, i) => (score(node, direction) > score(this.nodes[bestIndex], direction) ? i : bestIndex),
        0,
      );
    this.start = best(-1);
    this.end = best(1);
  }

  isDropped(a, b) {
    return this.droppedUntil.has(edgeKey(a, b));
  }

  // Dijkstra over the current network, skipping links that are down. Returns null if unreachable.
  shortestPath(from, to) {
    const count = this.nodes.length;
    const distance = new Array(count).fill(Infinity);
    const previous = new Array(count).fill(-1);
    const visited = new Array(count).fill(false);
    distance[from] = 0;
    for (let step = 0; step < count; step += 1) {
      let current = -1;
      for (let i = 0; i < count; i += 1) {
        if (!visited[i] && (current < 0 || distance[i] < distance[current])) current = i;
      }
      if (current < 0 || distance[current] === Infinity || current === to) break;
      visited[current] = true;
      for (const [next, length] of this.adjacency[current]) {
        if (this.isDropped(current, next)) continue;
        if (distance[current] + length < distance[next]) {
          distance[next] = distance[current] + length;
          previous[next] = current;
        }
      }
    }
    if (distance[to] === Infinity) return null;
    const path = [];
    for (let node = to; node >= 0; node = previous[node]) path.unshift(node);
    return path;
  }

  step(seconds) {
    this.time += seconds;
    if (this.updateLinks()) this.route = this.shortestPath(this.start, this.end) || this.route;
    this.launchPackets();
    this.movePackets(seconds);
    this.flashes = this.flashes.filter((flash) => this.time - flash.time < FLASH_SECONDS);
  }

  updateLinks() {
    let changed = false;
    for (const [key, until] of this.droppedUntil) {
      if (until < this.time) {
        this.droppedUntil.delete(key);
        changed = true;
      }
    }
    // Drop a link in the middle of the current route, never one touching an endpoint.
    if (this.time >= this.nextDropAt && this.route.length > 4) {
      const index = 1 + Math.floor(((this.time * 7.3) % 1) * (this.route.length - 3));
      this.droppedUntil.set(edgeKey(this.route[index], this.route[index + 1]), this.time + LINK_DOWN_SECONDS);
      this.nextDropAt = this.time + SECONDS_BETWEEN_DROPS;
      changed = true;
    }
    return changed;
  }

  // Alternate requests going out with replies coming back.
  launchPackets() {
    if (this.time < this.nextPacketAt || this.route.length < 2) return;
    const path = this.sendOutbound ? this.route.slice() : this.route.slice().reverse();
    this.packets.push({ path, index: 0, progress: 0, outbound: this.sendOutbound, trail: [] });
    this.sendOutbound = !this.sendOutbound;
    this.nextPacketAt = this.time + SECONDS_BETWEEN_PACKETS;
  }

  movePackets(seconds) {
    const speed = Math.max(this.width, this.height) * 0.11;
    for (const packet of this.packets) {
      const from = this.nodes[packet.path[packet.index]];
      const to = this.nodes[packet.path[packet.index + 1]];
      packet.progress += (speed * seconds) / Math.max(1, Math.hypot(to.x - from.x, to.y - from.y));
      while (!packet.done && packet.progress >= 1) this.arriveAtNode(packet);
      if (!packet.done) this.placePacket(packet);
    }
    this.packets = this.packets.filter((packet) => !packet.done);
  }

  arriveAtNode(packet) {
    packet.progress -= 1;
    packet.index += 1;
    if (packet.index >= packet.path.length - 1) {
      packet.done = true;
      return;
    }
    const here = packet.path[packet.index];
    if (!this.isDropped(here, packet.path[packet.index + 1])) return;
    const detour = this.shortestPath(here, packet.path[packet.path.length - 1]);
    if (!detour) {
      packet.done = true;
      return;
    }
    packet.path = detour;
    packet.index = 0;
    this.flashes.push({ node: here, time: this.time });
  }

  placePacket(packet) {
    const from = this.nodes[packet.path[packet.index]];
    const to = this.nodes[packet.path[packet.index + 1]];
    packet.x = from.x + (to.x - from.x) * packet.progress;
    packet.y = from.y + (to.y - from.y) * packet.progress;
    packet.trail.push([packet.x, packet.y]);
    if (packet.trail.length > TRAIL_LENGTH) packet.trail.shift();
  }
}

const drawDroppedLink = (ctx, a, b) => {
  ctx.setLineDash([4, 5]);
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
  ctx.setLineDash([]);
  const midX = (a.x + b.x) / 2;
  const midY = (a.y + b.y) / 2;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(midX - 5, midY - 5);
  ctx.lineTo(midX + 5, midY + 5);
  ctx.moveTo(midX + 5, midY - 5);
  ctx.lineTo(midX - 5, midY + 5);
  ctx.stroke();
};

/**
 * Paints one frame. `palette` holds CSS colour strings; `fade` (0..1) dims everything
 * so slide text stays dominant on project slides.
 */
export const drawNetwork = (ctx, network, palette, fade) => {
  const { nodes, edges, route } = network;
  ctx.globalAlpha = 1;
  ctx.fillStyle = palette.background;
  ctx.fillRect(0, 0, network.width, network.height);

  const onRoute = new Set();
  for (let i = 0; i < route.length - 1; i += 1) onRoute.add(edgeKey(route[i], route[i + 1]));

  for (const edge of edges) {
    const a = nodes[edge.a];
    const b = nodes[edge.b];
    if (network.droppedUntil.has(edge.key)) {
      ctx.strokeStyle = palette.dropped;
      ctx.globalAlpha = 0.9 * fade;
      drawDroppedLink(ctx, a, b);
      continue;
    }
    const routed = onRoute.has(edge.key);
    ctx.strokeStyle = palette.line;
    ctx.globalAlpha = (routed ? palette.lineAlpha * 2.6 : palette.lineAlpha) * fade;
    ctx.lineWidth = routed ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  nodes.forEach((node, i) => {
    const endpoint = i === network.start || i === network.end;
    ctx.globalAlpha = (endpoint ? 1 : 0.75) * fade;
    ctx.fillStyle = palette.node;
    ctx.beginPath();
    ctx.arc(node.x, node.y, endpoint ? 4.5 : 2.2, 0, Math.PI * 2);
    ctx.fill();
    if (endpoint) {
      ctx.strokeStyle = palette.node;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
      ctx.stroke();
    }
  });

  for (const flash of network.flashes) {
    const age = network.time - flash.time;
    const node = nodes[flash.node];
    ctx.globalAlpha = (1 - age) * fade;
    ctx.strokeStyle = palette.signal;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(node.x, node.y, 6 + age * 22, 0, Math.PI * 2);
    ctx.stroke();
  }

  for (const packet of network.packets) {
    const colour = packet.outbound ? palette.signal : palette.reply;
    if (packet.trail.length > 1) {
      ctx.strokeStyle = colour;
      ctx.globalAlpha = 0.5 * fade;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(packet.trail[0][0], packet.trail[0][1]);
      for (const [x, y] of packet.trail) ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.globalAlpha = fade;
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(packet.x, packet.y, packet.outbound ? 4 : 3, 0, Math.PI * 2);
    ctx.fill();
    // A dark outline keeps the yellow signal visible on a white page.
    ctx.strokeStyle = palette.outline;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};
