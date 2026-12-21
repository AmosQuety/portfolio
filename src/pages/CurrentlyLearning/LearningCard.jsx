// components/LearningCard.js
import PropTypes from "prop-types";
import { motion } from "framer-motion";

export const LearningCard = ({ icon: Icon, name, context }) => (
  <motion.div className="h-full border-t-2 border-ink pt-4">
    <div className="h-full flex items-start gap-4">
      {/* Icon Container */}
      <div
        aria-hidden="true"
        className="mt-1 flex-shrink-0 w-11 h-11 flex items-center justify-center bg-paper border border-line text-ink"
      >
        <Icon size={22} />
      </div>

      {/* Text Content */}
      <div className="flex-1">
        <h4 className="font-display font-extrabold text-ink text-lg mb-1">
          {name}
        </h4>
        <p className="text-sm text-muted leading-relaxed">{context}</p>
      </div>
    </div>
  </motion.div>
);

LearningCard.propTypes = {
  icon: PropTypes.elementType.isRequired,
  name: PropTypes.string.isRequired,
  context: PropTypes.string.isRequired,
};
