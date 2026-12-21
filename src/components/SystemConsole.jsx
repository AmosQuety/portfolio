import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTerminal, FaChevronRight, FaExpand, FaCompress, FaMinus, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../context/PortfolioContext';
import { completeInput, runCommand } from './console/commands';

const INTRO_LINES = [
  { type: 'out', text: 'NABASA-OS [Version 2.6.0]' },
  { type: 'out', text: '(c) 2026 Nabasa Amos. All rights reserved.' },
  { type: 'out', text: '\u00a0' },
  { type: 'out', text: 'Type "help" for available commands, or "whoami" to start.' },
];

export const SystemConsole = () => {
  const {
    isConsoleOpen, setIsConsoleOpen, activeLens, setActiveLens,
    isHighContrast, toggleHighContrast, theme, toggleTheme,
  } = usePortfolio();
  const navigate = useNavigate();
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState(INTRO_LINES);
  // Commands typed so far, newest last, for the up and down arrows.
  const [pastCommands, setPastCommands] = useState([]);
  const [recallIndex, setRecallIndex] = useState(null);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '`') {
        e.preventDefault();
        setIsConsoleOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsConsoleOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsConsoleOpen]);

  useEffect(() => {
    if (isConsoleOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isConsoleOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;
    setPastCommands(prev => [...prev, trimmed].slice(-50));
    setRecallIndex(null);

    let cleared = false;
    const lines = runCommand(trimmed, {
      activeLens, setActiveLens, isHighContrast, toggleHighContrast,
      theme, toggleTheme, isMaximized, setIsMaximized,
      close: () => setIsConsoleOpen(false),
      clear: () => { cleared = true; },
      navigate,
      openUrl: (href) => window.open(href, '_blank', 'noopener,noreferrer'),
      download: (href, filename) => {
        const link = document.createElement('a');
        link.href = href;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      },
      // The AI assistant listens for this event; it marks the event handled when it is on the page.
      ask: (question) => {
        const event = new CustomEvent('concierge:ask', { detail: { question, handled: false } });
        window.dispatchEvent(event);
        return event.detail.handled;
      },
    });

    if (cleared) {
      setHistory([]);
      return;
    }
    setHistory(prev => [...prev, { type: 'cmd', text: trimmed }, ...lines]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      if (pastCommands.length === 0) return;
      e.preventDefault();
      const last = pastCommands.length - 1;
      let next;
      if (e.key === 'ArrowUp') next = recallIndex === null ? last : Math.max(0, recallIndex - 1);
      else next = recallIndex === null ? null : recallIndex + 1 > last ? null : recallIndex + 1;
      setRecallIndex(next);
      setInput(next === null ? '' : pastCommands[next]);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const { value, matches } = completeInput(input);
      setInput(value);
      if (matches.length > 1) {
        setHistory(prev => [...prev, { type: 'out', text: matches.join('   ') }]);
      }
    }
  };

  const renderLine = (line, i) => {
    const size = 'text-[11px] sm:text-[12px] md:text-[13px] leading-relaxed';
    if (line.type === 'cmd') {
      return <div key={i} className={`${size} text-cyan-400 font-bold`}>{`> ${line.text}`}</div>;
    }
    if (line.type === 'card') {
      return (
        <pre key={i} className={`${size} my-1 whitespace-pre-wrap border-l-2 border-cyan-400 pl-3 text-[#e6edf3]`}>
          {line.lines.join('\n')}
        </pre>
      );
    }
    if (line.type === 'links') {
      return (
        <ul key={i} className={`${size} space-y-1`}>
          {line.items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target={item.href.startsWith('mailto:') ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      );
    }
    return (
      <div key={i} className={`${size} whitespace-pre-wrap text-[#c9d1d9]`}>
        {line.text}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isConsoleOpen && (
        <motion.div
          initial={{ opacity: 0, y: isMaximized ? 0 : -20, scale: isMaximized ? 1 : 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: isMaximized ? 0 : -20, scale: isMaximized ? 1 : 0.95 }}
          className={`fixed z-[10000] bg-[#0d1117] border border-[#30363d] flex flex-col font-mono shadow-2xl transition-all duration-300 ${
            isMaximized 
              ? 'inset-0 rounded-none' 
              : 'top-16 sm:top-20 md:top-24 left-1/2 -translate-x-1/2 w-[95%] sm:w-[90%] max-w-2xl h-[calc(100%-6rem)] sm:h-[500px] rounded-t-2xl sm:rounded-2xl'
          }`}
        >
          {/* Terminal Header */}
          <div className="flex items-center gap-4 px-4 py-3 border-b border-[#30363d] bg-[#161b22]">
            <div className="flex gap-2">
              <button 
                onClick={() => setIsConsoleOpen(false)}
                className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors flex items-center justify-center text-[6px] text-black group"
              >
                <FaTimes className="opacity-0 group-hover:opacity-100" />
              </button>
              <button 
                onClick={() => setIsConsoleOpen(false)}
                className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 transition-colors flex items-center justify-center text-[6px] text-black group"
              >
                <FaMinus className="opacity-0 group-hover:opacity-100" />
              </button>
              <button 
                onClick={() => setIsMaximized(!isMaximized)}
                className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 transition-colors flex items-center justify-center text-[6px] text-black group"
              >
                {isMaximized ? <FaCompress className="opacity-0 group-hover:opacity-100" /> : <FaExpand className="opacity-0 group-hover:opacity-100" />}
              </button>
            </div>
            
            <div className="flex items-center gap-2 text-cyan-400">
              <FaTerminal size={12} />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Nabasa-OS_v2.6_Console</span>
            </div>
            
            <div className="ml-auto text-[10px] text-[#8b949e] font-bold uppercase tracking-widest hidden sm:block">
              Root@Portfolio: ~
            </div>
          </div>

          {/* Console Content */}
          <div 
            ref={scrollRef} 
            className="flex-1 overflow-y-auto text-[#e6edf3] p-6 space-y-2 scrollbar-hide"
          >
            {history.map(renderLine)}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-[#161b22] border-t border-[#30363d]">
            <div className="flex items-center gap-3 px-4 py-2 bg-[#0d1117] rounded-lg border border-[#30363d] focus-within:border-cyan-400 transition-colors">
              <FaChevronRight className="text-cyan-500 text-[10px]" />
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Console command"
                className="bg-transparent border-none outline-none text-[#e6edf3] caret-cyan-400 text-xs sm:text-sm w-full font-mono placeholder:text-[#6e7681]"
                placeholder="system_prompt > _"
                autoFocus
              />
            </div>
            <div className="mt-2 flex justify-between items-center px-4">
              <span className="text-[10px] text-[#8b949e] uppercase tracking-widest">Connection: Secure (SSL/TLS 1.3)</span>
              <span className="text-[10px] text-[#8b949e] uppercase tracking-widest">ESC to Exit</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
