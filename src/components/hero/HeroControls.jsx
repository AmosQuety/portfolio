import PropTypes from "prop-types";
import { FaPause, FaPlay, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FOCUS_RING } from "./HeroSlides";

const SQUARE_BUTTON = `grid h-11 w-11 place-items-center border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors ${FOCUS_RING}`;

export const SlideArrows = ({ onPrevious, onNext }) => (
  <>
    <button
      type="button"
      aria-label="Previous slide"
      onClick={onPrevious}
      className={`${SQUARE_BUTTON} absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 bg-paper md:grid`}
    >
      <FaChevronLeft aria-hidden="true" />
    </button>
    <button
      type="button"
      aria-label="Next slide"
      onClick={onNext}
      className={`${SQUARE_BUTTON} absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 bg-paper md:grid`}
    >
      <FaChevronRight aria-hidden="true" />
    </button>
  </>
);

SlideArrows.propTypes = {
  onPrevious: PropTypes.func.isRequired,
  onNext: PropTypes.func.isRequired,
};

export const SlideControls = ({ names, activeIndex, onSelect, isPaused, onTogglePause, caption }) => (
  <div className="relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2 pb-20">
    <button
      type="button"
      aria-label={isPaused ? "Play slideshow and animation" : "Pause slideshow and animation"}
      onClick={onTogglePause}
      className={SQUARE_BUTTON}
    >
      {isPaused ? <FaPlay aria-hidden="true" size={13} /> : <FaPause aria-hidden="true" size={13} />}
    </button>
    <div className="flex flex-wrap">
      {names.map((name, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={name}
            type="button"
            aria-label={`Slide ${index + 1} of ${names.length}: ${name}`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => onSelect(index)}
            className={`flex min-h-[44px] min-w-[44px] items-center gap-2 px-1.5 text-sm ${isActive ? "font-bold text-ink" : "text-muted hover:text-ink"} ${FOCUS_RING}`}
          >
            <span
              aria-hidden="true"
              className={`block h-1 transition-all ${isActive ? "w-7 bg-ink" : "w-3.5 bg-muted/50"}`}
            />
            <span aria-hidden="true" className="hidden sm:inline">
              {name}
            </span>
          </button>
        );
      })}
    </div>
    <p className="ml-auto hidden pr-16 text-sm text-muted lg:block">{caption}</p>
  </div>
);

SlideControls.propTypes = {
  names: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeIndex: PropTypes.number.isRequired,
  onSelect: PropTypes.func.isRequired,
  isPaused: PropTypes.bool.isRequired,
  onTogglePause: PropTypes.func.isRequired,
  caption: PropTypes.string.isRequired,
};
