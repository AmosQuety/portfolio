import { ContactForm } from "../contact/ContactForm";
import { SocialLinks } from "../contact/SocialLinks";
import { SectionHeading } from "../../components/editorial";

export const ContactSection = () => (
  <section
    id="contact"
    className="mt-20 md:mt-32 py-12 md:py-16 bg-paper text-ink scroll-mt-16"
  >
    <div className="max-w-7xl mx-auto">
      <SectionHeading title="Get in touch" index="06" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ContactForm />
        <SocialLinks />
      </div>
    </div>
  </section>
);
