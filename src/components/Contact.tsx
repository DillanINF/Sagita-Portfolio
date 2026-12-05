import { LuMail, LuMessageCircle } from "react-icons/lu";
import { contact } from "../data/portfolio";
import Socials from "./Socials";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" data-reveal>
        <span>Have a story to tell?</span> <span>Let&apos;s make it heard.</span>
      </h2>
      <div className="actions">
        <a className="button" href={`mailto:${contact.email}`} data-magnetic>
          <LuMail aria-hidden="true" /> Send an Email
        </a>
        <a className="button button--line" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" data-magnetic>
          <LuMessageCircle aria-hidden="true" /> Contact via WhatsApp
        </a>
      </div>
      <dl className="contact__details">
        <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">{contact.whatsappDisplay}</a></dd></div>
        <div><dt>Social</dt><dd><Socials /></dd></div>
      </dl>
    </section>
  );
}
