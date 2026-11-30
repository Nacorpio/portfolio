# Portfolio wireframe (SPA, React + Bootstrap)

Decisions: single page, English for now (language switch later), Bootstrap for layout + own CSS for the look.
Public contact info: email, GitHub, LinkedIn only (no phone/address). No photo yet.

Order: Navbar > Hero > Projects > Skills > Experience > About > Contact > Footer

```
NAVBAR (sticky, hamburger on mobile)  Name | Projects Skills Experience About Contact
HERO       Name, title, short description, [View projects] [Contact me], GitHub, LinkedIn
PROJECTS   cards (3/row desktop, 2 tablet, 1 phone)
           - Grand Theft Zombies: GTA V zombie survival mod, 300,000+ downloads, "Top Rated"; C#, ScriptHookVDotNet; [View mod]
           - nChem: project to teach myself more organic chemistry; [GitHub]
SKILLS     5 cards, one per group
           Languages: C#, Visual Basic, JavaScript, C++
           Frontend: HTML, CSS, React, Bootstrap
           C# / .NET libraries: Newtonsoft.Json, Selenium, HtmlAgilityPack, Regex, UnitsNet
           Tools: GitHub, Git, Visual Studio, Visual Studio Code, ReSharper
           Creative: Cinema 4D, Photoshop, Illustrator, Ableton, FL Studio
EXPERIENCE vertical timeline, newest first
           2026 Lexicon, Full Stack C# .NET
           2024 Internship, IT-center, Smedjebacken
           2021 Newspaper delivery, Point Logistik
           2021 Programming 1 & 2, Network Security (NTI-gymnasiet)
           2016 Internship, Tarsier Studios, Malmo
           2015 Grand Theft Zombies released
ABOUT      text from profile (photo later)
CONTACT    email, GitHub, LinkedIn
FOOTER     (c) year Name
```

## Component structure (decided 2026-11-29)

```
src/
  components/
    layout/   Navbar, Footer
    sections/ Hero, Projects, Skills, Experience, About, Contact
    ui/       ProjectCard, SkillGroupCard, TimelineEntry, ContactBadge
  data/       projects.js, skills.js, timeline.js
  App.js      composes the sections only
```
Separate card components because project and skill cards have different props.
