import { useRef } from "react";
import { FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { toast } from "react-toastify";
import { PANEL, PRIMARY_BUTTON } from "../../components/editorial";

export const ContactForm = () => {
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formRef.current) return;

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully!");
      formRef.current.reset();
    } catch (error) {
      toast.error("Failed to send message. Please try again.");

    }
  };

  return (
    <div className={`${PANEL} p-6 sm:p-8`}>
      <h3 className="font-display text-2xl font-extrabold mb-6 text-ink flex items-center gap-3">
        <FaEnvelope aria-hidden="true" />
        Message
      </h3>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-5"
        id="contact-form"
      >
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-bold text-ink mb-2"
          >
            Name
          </label>
          <input
            type="text"
            name="from_name"
            id="name"
            required
            className="w-full bg-paper border-2 border-line px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-bold text-ink mb-2"
          >
            Email
          </label>
          <input
            type="email"
            name="from_email"
            id="email"
            required
            className="w-full bg-paper border-2 border-line px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors"
            placeholder="name@email.com"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-bold text-ink mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className="w-full bg-paper border-2 border-line px-4 py-3 text-ink placeholder:text-muted focus:outline-none focus:border-ink transition-colors"
            placeholder="Say whats on your mind ..."
          ></textarea>
        </div>

        <button
          type="submit"
          className={`w-full justify-center ${PRIMARY_BUTTON}`}
        >
          Send message
        </button>
      </form>
    </div>
  );
};
