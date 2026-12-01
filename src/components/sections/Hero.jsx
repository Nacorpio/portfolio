import ContactBadge from "../ui/ContactBadge";
import "./Hero.css";

// TODO: replace with your real LinkedIn URL
const LINKEDIN_URL = "https://www.linkedin.com/in/gustav-jeppsson-08972897/";

function Hero() {
  return (
    <section id="home" className="hero text-light text-center">
      <div className="container">
        <h1 className="display-4 fw-bold">Gustav Jeppsson</h1>
        <p className="lead mb-1">Full-stack C# .NET developer in training</p>
        <p className="mx-auto hero-text">
          Self-taught programmer with 15 years of passion for IT, creator of the
          Grand Theft Zombies mod, now building web applications.
        </p>

        <div className="d-flex justify-content-center gap-3 mb-4">
          <a className="btn btn-primary" href="#projects">
            View projects
          </a>
          <a className="btn btn-outline-light" href="#contact">
            Contact me
          </a>
        </div>

        <div className="d-flex justify-content-center gap-2">
          <ContactBadge label="GitHub" icon="github" href="https://github.com/Nacorpio" />
          <ContactBadge label="LinkedIn" icon="linkedin" href={LINKEDIN_URL} />
        </div>
      </div>
    </section>
  );
}

export default Hero;
