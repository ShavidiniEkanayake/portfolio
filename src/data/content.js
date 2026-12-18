// Central content for both sides of the portfolio.
// Edit text here — the pages render straight from this file.

export const profile = {
  name: 'Shavidini Ekanayake',
  shortName: 'Shavi',
  location: 'Based in Sri Lanka',
  email: 'shavidilunika10s@gmail.com',
  phone: '+94703009912',
  photo: './images/profile.png',
  socials: [
    { label: 'GitHub', href: 'https://github.com/ShavidiniEkanayake' },
    { label: 'Email', href: 'mailto:shavidilunika10s@gmail.com' },
  ],
};

const education = [
  {
    title: 'Sri Lanka Institute of Information Technology',
    meta: 'BSc (Hons) in IT — Software Engineering',
    date: '2020 — 2024',
  },
  {
    title: 'Anuradhapura Central College',
    meta: 'Secondary education',
    date: '2010 — 2019',
  },
];

const certifications = [
  { title: 'Microsoft Certified: Azure Fundamentals (AZ-900)', date: 'Jul 2022' },
  { title: 'Postman API Fundamentals Student Expert', date: 'Dec 2022' },
  { title: 'Oracle Cloud Data Management Foundations Associate', date: 'Dec 2022' },
  { title: 'Remote Work & Virtual Collaboration Professional', date: 'Dec 2021' },
  { title: 'Oracle Foundations Associate', date: 'Nov 2021' },
  { title: 'Scrum Foundation Professional (SFPC)', date: 'Jul 2021' },
];

export const sides = {
  dev: {
    key: 'dev',
    path: '/dev',
    index: '01',
    label: 'Code',
    title: 'Developer',
    role: 'Creative Software Developer',
    theme: 'light',
    tagline: 'Building products from the interface to the code that powers them.',
    intro:
      "I'm a creative software developer from Sri Lanka with a strong focus on design. I work across the full stack — crafting responsive, animated interfaces in React and Next.js and building the Node and database layers behind them — and I care about every detail of the software lifecycle, from concept to production.",
    whatIDo:
      'I build web applications end to end. On the front end I work with React, Next.js and Tailwind, pushing CSS and motion to make interfaces feel alive. On the back end I build with Node, Express, MongoDB and MySQL, design REST APIs and microservices, and test everything with Postman.',
    projects: [
      {
        title: 'Todo List Manager',
        meta: 'Next.js · Frontend',
        href: 'https://github.com/ShavidiniEkanayake/todo-list-manager',
        image: './images/todo-list.png',
      },
      {
        title: 'FoodLabs Delivery',
        meta: 'React · Web app',
        href: 'https://github.com/ShavidiniEkanayake/foodlabs',
        image: './images/food-delivery.png',
      },
      {
        title: 'Collaborative Shopping Platform',
        meta: 'REST · Microservices',
        href: 'https://gitlab.com/sliit-ds-project-y03s02',
        image: './images/herbland.png',
      },
    ],
    stack: [
      { title: 'Frontend', meta: 'React, Next.js, JavaScript, HTML, CSS, Sass, Tailwind, Bootstrap' },
      { title: 'Backend', meta: 'Node.js, Express, REST APIs, Microservices' },
      { title: 'Data', meta: 'MongoDB, MySQL' },
      { title: 'Tooling', meta: 'Git, Postman, Azure, Oracle Cloud' },
    ],
    experience: [
      {
        title: 'iTelasoft (Pvt) Ltd',
        meta: 'Intern UI/UX Engineer',
        date: 'Aug 2023 — Feb 2024',
      },
      {
        title: 'Stephen Innovations (Pvt) Ltd',
        meta: 'Intern Full Stack Developer (MERN)',
        date: 'Jan 2023 — Aug 2023',
      },
    ],
    education,
    certifications,
  },

  design: {
    key: 'design',
    path: '/design',
    index: '02',
    label: 'Design',
    title: 'Designer',
    role: 'UI / UX & Visual Designer',
    theme: 'dark',
    tagline: 'Designing clear, considered interfaces — pixel by pixel.',
    intro:
      "On the design side I shape how products look, feel and flow. I design user interfaces and prototypes in Figma, explore visual ideas in Illustrator and Photoshop, and because I also write the code, my designs are made to be built — not just admired.",
    whatIDo:
      'UI design, interactive prototypes, design systems and visual design. I start from the user flow, move into wireframes, and finish with polished, developer-ready screens and prototypes that hand off cleanly to engineering.',
    projects: [
      {
        title: 'Loan Application',
        meta: 'UI Design · Prototype',
        href: 'https://www.figma.com/file/6bHiZtNd7J886HEKj33E88/Loan-Application?type=design&node-id=0%3A1&mode=design&t=c6oCN8KKaI6YiCSA-1',
        image: './images/loan-application.png',
      },
      {
        title: 'FoodLabs Delivery App',
        meta: 'UI Design · Mobile',
        href: 'https://www.figma.com/file/zfHWGNoGgl7ILOgZRowX0l/FoodLabs?type=design&node-id=0%3A1&mode=design&t=Z1MrIPw48JDy9Nxj-1',
        image: './images/food-delivery.png',
      },
      {
        title: 'Postman Designs',
        meta: 'Visual Design · Figma',
        href: 'https://www.figma.com/file/zpALCbsp5Vvl3FsxH82jDJ/Postman?type=design&node-id=0%3A1&mode=design&t=7p7eeUxC65ZmWKHf-1',
        image: './images/postman-student-expert.png',
      },
    ],
    stack: [
      { title: 'Interface', meta: 'Figma, Adobe XD' },
      { title: 'Visual', meta: 'Illustrator, Photoshop, Canva' },
      { title: 'No-code', meta: 'Webflow' },
      { title: 'Process', meta: 'User flows, Wireframes, Prototyping, Design systems' },
    ],
    experience: [
      {
        title: 'iTelasoft (Pvt) Ltd',
        meta: 'Intern UI/UX Engineer',
        date: 'Aug 2023 — Feb 2024',
      },
    ],
    education,
    certifications: [],
  },
};
