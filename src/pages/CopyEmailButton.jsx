import { useState } from "react";
import { FaEnvelope, FaCheck } from "react-icons/fa";
import { SECONDARY_BUTTON } from "../components/editorial";

const CopyEmailButton = () => {
  const [isCopied, setIsCopied] = useState(false);
  const email = "amosnabasa4@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setIsCopied(true);

    // Reset the "Copied" state after a few seconds
    setTimeout(() => {
      setIsCopied(false);
    }, 2500);
  };

  return (
    <div className="mt-10">
      <p className="text-muted mb-3">
        Prefer to use your own email client?
      </p>
      <button
        onClick={handleCopy}
        type="button"
        className={SECONDARY_BUTTON}
      >
        {isCopied ? (
          <>
            <FaCheck aria-hidden="true" />
            <span aria-live="polite">Copied to clipboard</span>
          </>
        ) : (
          <>
            <FaEnvelope />
            <span>Copy my email address</span>
          </>
        )}
      </button>
    </div>
  );
};

export default CopyEmailButton;
