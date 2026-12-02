import contacts from "../../data/contacts";
import ContactBadge from "../ui/ContactBadge";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero text-light text-center">
      <div className="container">
        <h1 className="display-4 fw-bold">
          {/* The visible letters are drawn by CSS (::after), so the real name
              goes in aria-label for screen readers. */}
          <span
            className="fx-decoder"
            role="img"
            aria-label="Gustav Jeppsson"
          />
        </h1>
        <p className="lead mb-1">Full-stack C# .NET developer in training</p>
        <p className="mx-auto hero-text">
          Self-taught programmer with 15 years of passion for IT, creator of the
          Grand Theft Zombies mod, now building web applications.
        </p>

        <div className="d-flex justify-content-center gap-3 mb-4">
          <a className="btn btn-primary btn-press" href="#projects">
            View projects
          </a>
          <a className="btn btn-outline-light btn-press" href="#contact">
            Contact me
          </a>
        </div>

        <div className="d-flex justify-content-center gap-2">
          {contacts
            .filter((contact) => contact.id !== "email")
            .map((contact) => (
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

export default Hero;
