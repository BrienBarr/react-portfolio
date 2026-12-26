// Each role is one row on the timeline. `color` is a token from tokens.css.
export const roles = [
  {
    id: "av-editor",
    title: "Assistant audio/video editor",
    employer: "Bowen Technovation",
    start: 2002,
    end: 2003,
    track: "Audio and video",
    color: "--blue",
  },
  {
    id: "websites",
    title: "Website creation and maintenance",
    employer: "Bowen Technovation",
    start: 2003,
    end: 2021,
    track: "Websites",
    color: "--teal",
  },
  {
    id: "interactives",
    title: "Full stack interactive developer",
    employer: "Bowen Technovation",
    start: 2017,
    end: 2021,
    track: "Interactives",
    color: "--coral",
  },
  {
    id: "software-engineer",
    title: "Software engineer",
    employer: "Mediavine",
    start: 2021,
    end: 2026,
    track: "Software engineering",
    color: "--amber",
  },
];

export const employers = [
  {
    name: "Mediavine",
    location: "Remote",
    years: "2021–2026",
    titles: [
      { title: "Software Engineer III", years: "2025–2026" },
      { title: "Software Engineer II", years: "2021–2025" },
    ],
    highlights: [
      "Led full-stack features from start to finish with React, Node.js, NestJS and PHP",
      "Built and maintained the interfaces of WordPress plugins",
      "Reviewed code and mentored teammates",
    ],
  },
  {
    name: "Bowen Technovation",
    location: "Indianapolis",
    years: "2002–2021",
    titles: [
      { title: "Full Stack Interactive Developer", years: "2017–2021" },
      { title: "Website Creation and Maintenance", years: "2003–2021" },
      { title: "Assistant Audio/Video Editor", years: "2002–2003" },
    ],
    highlights: [
      "Designed and deployed interactive experiences for museums and science centers",
      "Developed and maintained the company's websites",
      "Directed audio, video and interactive content",
    ],
  },
];
