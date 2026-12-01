function About() {
  return (
    <section id="about" className="py-5 bg-body-tertiary">
      <div className="container">
        <h2 className="text-center mb-4">About me</h2>
        <div className="row justify-content-center">
          {/* Photo column goes here later, then change the text column to col-lg-7 */}
          <div className="col-lg-8">
            <p>
              I'm a self-taught programmer with a passion for IT that goes back
              more than 15 years. I'm strongest in C#, and I also enjoy
              the creative side of technology: graphic design, 3D modelling and
              music production.
            </p>
            <p>
              In 2015 I released Grand Theft Zombies, a mod for Grand Theft Auto
              V that has since passed 350,000 downloads. As lead developer I
              worked on everything from the concept and the code to releases
              and community feedback. In 2016 I did an internship at Tarsier
              Studios, which gave me a look at professional game development.
            </p>
            <p>
              Right now I'm studying to become a full-stack C# .NET developer,
              and I'm motivated to bring my technical and creative
              problem-solving into a professional role. I learn quickly and I'm
              used to working with international teams.
            </p>
            <p>
              I also experiment with AI-assisted development. In several of my
              projects I design the architecture, break the work into
              specifications and tickets with AI tooling, coordinate the
              process, and review every change before it is committed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
