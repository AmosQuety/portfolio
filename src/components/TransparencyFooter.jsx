import React from 'react';
import { FaCheckCircle, FaBolt, FaWeightHanging, FaRobot, FaUserEdit } from 'react-icons/fa';
import { usePortfolio } from '../context/PortfolioContext';
import PropTypes from 'prop-types';

const TransparencyFooter = ({ siteTitle }) => {
  const metrics = [
    { label: 'Portfolio Bundle Size', value: '142kb', icon: FaWeightHanging },
    { label: 'AI Latency (Avg)', value: '840ms', icon: FaBolt },
    { label: 'Lighthouse Score', value: '100/100', icon: FaCheckCircle },
  ];

  const { activeLens } = usePortfolio();
  const isRecruiterMode = activeLens === 'recruiter';

  return (
    <footer className="mt-20 border-t-2 border-ink bg-paper py-12">
      <div className="max-w-7xl mx-auto">
        {/* Transparency Metrics */}
        {!isRecruiterMode && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {metrics.map((metric, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-surface border border-line">
                <div aria-hidden="true" className="p-3 bg-paper border border-line text-ink">
                  <metric.icon size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-muted font-semibold">{metric.label}</span>
                  <span className="font-display text-xl font-extrabold text-ink">{metric.value}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Disclaimer & Copyright */}
        <div className={`flex flex-col md:flex-row justify-between items-center gap-8 ${!isRecruiterMode ? 'pt-8 border-t border-line' : ''}`}>
          <div className="max-w-md text-center md:text-left">
            {!isRecruiterMode && (
              <>
                <div className="flex items-center justify-center md:justify-start gap-2 text-ink mb-2">
                  <FaRobot size={14} />
                  <FaUserEdit size={14} />
                  <span className="text-xs font-bold">Human-AI collaboration report</span>
                </div>
                <p className="text-xs text-muted leading-relaxed italic">
                  "Engineered by Amos using Antigravity & Gemini 3 as accelerators—Architecture and Final Decisions are human-driven."
                </p>
              </>
            )}
            {isRecruiterMode && (
              <p className="text-xs text-muted leading-relaxed italic">
                Optimized for Recruiter Experience.
              </p>
            )}
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-muted mb-1">
              © {new Date().getFullYear()} {siteTitle}. All Rights Reserved.
            </p>
            <div className="flex items-center justify-center md:justify-end gap-2 text-xs text-muted font-semibold">
              <span aria-hidden="true" className="w-2 h-2 bg-signal"></span>
              System Status: High Performance
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

TransparencyFooter.propTypes = {
  siteTitle: PropTypes.string.isRequired,
};

export default TransparencyFooter;
