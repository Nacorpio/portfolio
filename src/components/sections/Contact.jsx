import contacts from "../../data/contacts";
import ContactBadge from "../ui/ContactBadge";

function Contact() {
  return (
    <section id="contact" className="py-5 bg-dark text-light text-center">
      <div className="container">
        <h2 className="mb-3">Contact</h2>
        <p className="mb-4">
          Interested in working together or just want to say hello? Get in
          touch.
        </p>
        <div className="d-flex justify-content-center flex-wrap gap-3">
          {contacts.map((contact) => (
            <ContactBadge
              key={contact.id}
              label={contact.label}
              icon={contact.icon}
              href={contact.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
