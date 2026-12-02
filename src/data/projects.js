// Order matters: projects I wrote entirely myself come first,
// then the AI-assisted ones (aiAssisted: true shows an "AI" badge on the card).
const projects = [
  {
    id: "gtz",
    title: "Grand Theft Zombies",
    description:
      "A zombie survival mod for Grand Theft Auto V on PC with 350,000+ downloads and 800 likes on GTA5-Mods. Zombies spawn by location (soldiers at Fort Zancudo), with zombie dogs, fast zombies, randomized weapons, a blackout effect and an in-game menu configured through an INI file. I was lead developer.",
    tech: ["C#", "ScriptHookVDotNet"],
    aiAssisted: false,
    featured: true, // gets the animated border beam (only one project should)
    linkLabel: "View on GTA5-Mods",
    link: "https://www.gta5-mods.com/scripts/grand-theft-zombies",
  },
  {
    id: "nchem",
    title: "nChem",
    description:
      "A chemistry toolkit for simulating and predicting the outcome of reactions. Models elements, atoms, ions, compounds with oxidation numbers, redox equations and electron shells and orbitals, with its own unit system. Periodic table data comes from JSON or is scraped from the web. Work in progress.",
    tech: ["C#", ".NET Framework", "Newtonsoft.Json", "HtmlAgilityPack"],
    aiAssisted: false,
    linkLabel: "View on GitHub",
    link: "https://github.com/Nacorpio/nChem",
  },
  {
    id: "signal-net",
    title: "Signal.NET",
    description:
      "A .NET 11 framework for building Signal bots on signal-cli-rest-api, with DDD layers, dependency injection and a typed command system. Published as NuGet packages with a documentation site. Architecture designed by me; implementation AI-assisted and reviewed by me.",
    tech: ["C#", ".NET 11", "Docker", "NuGet"],
    aiAssisted: true,
    linkLabel: "View on GitHub",
    link: "https://github.com/Nacorpio/Signal.NET",
  },
  {
    id: "silo",
    title: "Silo",
    description:
      "A high-performance UI framework written in C# (.NET 11), focused on high-quality elements. Architecture designed by me; implementation AI-assisted and reviewed by me.",
    tech: ["C#", ".NET 11"],
    aiAssisted: true,
    linkLabel: "View on GitHub",
    link: "https://github.com/Nacorpio/Silo",
  },
  {
    id: "ip-blueprint-solutions",
    title: "IPBlueprintSolutions",
    description:
      "A web shop for 3D-printed items built with ASP.NET Core on .NET 10: catalogue, cart, SumUp checkout, order emails, admin area and Swedish/English localization.",
    tech: ["C#", "ASP.NET Core", "EF Core", "SQLite"],
    aiAssisted: true,
    linkLabel: "View on GitHub",
    link: "https://github.com/Nacorpio/IPBlueprintSolutions",
  },
  {
    id: "platsbanken-net",
    title: "Platsbanken.NET",
    description:
      "An unofficial .NET 10 client library for the Swedish Public Employment Service's open job-ad APIs, with search, streaming and taxonomy lookups. Early stage.",
    tech: ["C#", ".NET 10", "NuGet"],
    aiAssisted: true,
    linkLabel: "View on GitHub",
    link: "https://github.com/Nacorpio/Platsbanken.NET",
  },
];

export default projects;
