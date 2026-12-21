import PropTypes from "prop-types";
import { FOCUS_RING } from "./hero/HeroSlides";

// Shared pieces of the Option A ("Monograph") look, so every section below the hero
// speaks the same language: Hanken Grotesk headlines, ink on paper, square corners,
// thin rules, and yellow used only as a single signal (current role, key marker).

export { FOCUS_RING };

export const PRIMARY_BUTTON = `inline-flex min-h-[48px] items-center gap-2 px-6 font-bold bg-ink text-paper hover:bg-ink/85 transition-colors ${FOCUS_RING}`;
export const SECONDARY_BUTTON = `inline-flex min-h-[48px] items-center gap-2 px-6 font-bold border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors ${FOCUS_RING}`;
export const SMALL_BUTTON = `inline-flex min-h-[40px] items-center gap-2 px-4 text-sm font-bold border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors ${FOCUS_RING}`;

// Flat panel: no rounding, no glow, a hairline border that darkens on hover.
export const PANEL = "bg-surface border border-line";
export const PANEL_HOVER = "transition-colors duration-200 hover:border-ink/40";

// Small square label, e.g. dates and tech tags.
export const TAG = "inline-flex items-center px-2.5 py-1 text-xs font-semibold text-muted border border-line bg-paper";
// The one place yellow appears in a section. Text stays dark in both themes for contrast.
export const SIGNAL_TAG = "inline-flex items-center px-2.5 py-1 text-xs font-bold bg-signal text-[#111]";

export const SectionHeading = ({ title, kicker, index }) => (
  <header className="mb-10 md:mb-14 border-t-2 border-ink pt-5">
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 className="font-display font-extrabold text-ink text-[clamp(36px,5.2vw,72px)] leading-[0.92] tracking-[-0.03em]">
        {title}
      </h2>
      {index && (
        <span aria-hidden="true" className="font-display text-sm font-bold text-muted tabular-nums">
          {index}
        </span>
      )}
    </div>
    {kicker && <p className="mt-4 max-w-[40rem] text-lg leading-relaxed text-muted">{kicker}</p>}
  </header>
);

SectionHeading.propTypes = {
  title: PropTypes.string.isRequired,
  kicker: PropTypes.string,
  index: PropTypes.string,
};

// A short ink dash used in place of the old circled-check icons.
export const Bullet = ({ children }) => (
  <li className="flex items-start gap-3">
    <span aria-hidden="true" className="mt-[0.7em] block h-[2px] w-3 flex-shrink-0 bg-ink" />
    <span className="text-ink leading-relaxed">{children}</span>
  </li>
);

Bullet.propTypes = {
  children: PropTypes.node.isRequired,
};
