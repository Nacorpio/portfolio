# Portfolio

A responsive single-page personal portfolio built with React and Bootstrap, made as an individual project in the Lexicon Full Stack C# .NET course (Module 2, Frontend).

## Purpose

Show my skills, projects and experience in one place, with a layout that works on phones, tablets and desktops.

## Features

- Sticky navbar with a collapsing menu on small screens and smooth scrolling to each section
- Hero banner with call-to-action buttons and social links
- Projects section with cards and technology badges
- Skills grouped by category
- Vertical timeline of experience and education
- About and Contact sections with email, GitHub and LinkedIn links
- Responsive layout using the Bootstrap grid
- Content kept in data files (`src/data`), so components only render it

## Technologies

- React (Create React App)
- JavaScript (ES modules)
- Bootstrap 5.3 and Bootstrap Icons
- Custom CSS for the hero, navbar and timeline

## Project structure

```
src/
  components/
    layout/    Navbar, Footer
    sections/  Hero, Projects, Skills, Experience, About, Contact
    ui/        ProjectCard, SkillGroupCard, TimelineEntry, ContactBadge
  data/        projects.js, skills.js, timeline.js, contacts.js
  App.js       composes the sections
```

## How to run

Requires Node.js and npm.

```bash
git clone https://github.com/Nacorpio/portfolio.git
cd portfolio
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build:

```bash
npm run build
```

## How content is stored

There is no backend or database. Projects, skills, timeline entries and contact links live in plain JavaScript arrays in `src/data`. To change the content, edit those files.

## Planned improvements

- Photo in the About section
- Language switch (English / Swedish)
- Dark/light mode
- Deployment (GitHub Pages or similar)

## Author

Gustav Jeppsson, [GitHub](https://github.com/Nacorpio)
