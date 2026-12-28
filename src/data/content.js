// Central content for both sides of the portfolio.
// Edit text here - the pages render straight from this file.

export const profile = {
  name: 'Shavidini Ekanayake',
  shortName: 'Shavi',
  email: 'shavidilunika10s@gmail.com',
  phone: '+94703009912',
  photo: './images/profile.png',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shavidini-ekanayake/',
    },
    { label: 'GitHub', href: 'https://github.com/ShavidiniEkanayake' },
    { label: 'Email', href: 'mailto:shavidilunika10s@gmail.com' },
  ],
};

const education = [
  {
    title: 'Sri Lanka Institute of Information Technology',
    meta: 'BSc (Hons) in Information Technology, specialising in Software Engineering',
    date: '2020 - 2024',
  },
  {
    title: 'Anuradhapura Central College',
    meta: 'Secondary education',
    date: '2010 - 2019',
  },
];

const certifications = [
  {
    title: 'Oracle Cloud Data Management 2022 Foundations Associate',
    meta: 'Oracle',
    date: 'Dec 2022',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    meta: 'Postman',
    date: 'Dec 2022',
  },
  {
    title: 'Research Paper Publication',
    meta: 'Intl. Research Journal of Engineering & Management (IRJEM)',
    date: 'Nov 2022',
  },
  {
    title: 'Microsoft Certified: Azure Fundamentals',
    meta: 'Microsoft',
    date: 'Jul 2022',
  },
  {
    title: 'Remote Work and Virtual Collaboration',
    meta: 'CertiProf',
    date: 'Dec 2021',
  },
  {
    title: 'Oracle Cloud Foundations Associate',
    meta: 'Oracle',
    date: 'Nov 2021',
  },
  {
    title: 'Scrum Foundation Professional Certificate',
    meta: 'CertiProf',
    date: 'Jul 2021',
  },
];

export const sides = {
  dev: {
    key: 'dev',
    path: '/dev',
    index: '01',
    label: 'Code',
    title: 'Developer',
    photo: './images/developer-hero.jpg',
    photoPosition: '50% top', // crop focus: keeps the face in frame
    role: 'Software Engineer at qlub',
    educationPhoto: './images/graduation-cutout.webp',
    since: ['Coding', 'since', '2020'],
    overviewText:
      'Short on time? Swipe through a few highlights - drag, click or just watch.',
    theme: 'light',
    tagline:
      'Building products from the interface to the code that powers them.',
    intro:
      "I'm a creative software engineer at qlub with a BSc in Information Technology, specialising in Software Engineering, from SLIIT. I lead the architecture of our Loyalty module in React and Next.js, build the company websites, and work on the Go backend behind them - taking products all the way from concept to deployment.",
    whatIDo:
      'I build web products end to end. On the front end I architect React and Next.js apps with a focus on performance, responsiveness and delightful UX. On the back end I implement APIs and business logic in Go and Node.js, integrate systems, and work with MongoDB and MySQL. I use AI tools like Claude, Cursor and GitHub Copilot to ship faster and cleaner.',
    projects: [
      {
        title: 'Loyalty Module - qlub',
        meta: 'React · Next.js · Go - led architecture & build',
      },
      {
        title: 'Ceylon Experience',
        meta: 'MERN · Redux - admin portal for tourism agents',
      },
      {
        title: 'Event Planning Platform',
        meta: 'MERN - plan, organise & manage events',
      },
      {
        title: 'iRoyal Aesthetic',
        meta: 'Next.js · Redux · Tailwind CSS - UI design & build',
        description:
          'Designed the user interface for the entire website and built it end to end.',
        image: './images/iroyal-aesthetic.jpg',
      },
      {
        title: 'iTelaSoft Website',
        meta: 'React · Redux · CSS - component-based front end',
        description:
          'Implemented a component-based development approach for the company website front end.',
        href: 'https://www.itelasoft.com.au',
        image: './images/itelasoft-website.jpg',
      },
      {
        title: 'Collaborative Shopping Platform',
        meta: 'MERN · Microservices · Azure Kubernetes',
        href: 'https://gitlab.com/sliit-ds-project-y03s02',
        image: './images/herbland.jpg',
      },
      {
        title: 'FoodLabs Delivery',
        meta: 'React · Web app',
        href: 'https://github.com/ShavidiniEkanayake/foodlabs',
        image: './images/food-delivery.jpg',
      },
      {
        title: 'Todo List Manager',
        meta: 'Next.js · Frontend',
        href: 'https://github.com/ShavidiniEkanayake/todo-list-manager',
      },
    ],
    stack: [
      {
        title: 'Frontend',
        meta: 'React, Next.js, Redux, JavaScript, Tailwind, Sass, HTML, CSS',
      },
      {
        title: 'Backend',
        meta: 'Go, Node.js, Express, REST APIs, Microservices',
      },
      {
        title: 'Data & Cloud',
        meta: 'MongoDB, MySQL, Azure, Kubernetes, Oracle Cloud',
      },
      {
        title: 'AI & Tooling',
        meta: 'Claude, Cursor, GitHub Copilot, ChatGPT, Git, Postman',
      },
    ],
    experience: [
      {
        title: 'qlub',
        meta: 'Software Engineer',
        date: 'Nov 2024 - Present',
        description:
          'Leading the architecture and build of the Loyalty module in React and Next.js, and developing the company websites with a focus on performance and responsiveness. On the backend I implement APIs, business logic and system integrations in Go, and use AI tools like Claude, Cursor and Copilot to speed up delivery.',
      },
      {
        title: 'Kayble Zone (Pvt) Ltd',
        meta: 'Associate Software Engineer',
        date: 'Aug 2024 - Nov 2024',
        description:
          'Built Ceylon Experience, an admin portal for tourism agents to manage their services and operations - developed on the MERN stack with Redux for state management.',
      },
      {
        title: 'Kayble Zone (Pvt) Ltd',
        meta: 'Associate Software Developer',
        date: 'Mar 2024 - Aug 2024',
        description:
          'Developed front-end and back-end features for client web applications, working across React, Node.js and MongoDB in a hybrid team.',
      },
      {
        title: 'iTelaSoft',
        meta: 'Intern UI/UX Engineer',
        date: 'Aug 2023 - Apr 2024',
        description:
          'Designed intuitive web and mobile interfaces, including Path Migration - an Australia-based platform that guides people through applying for migration step by step.',
      },
      {
        title: 'Stephen Innovations',
        meta: 'Full Stack Developer - Intern',
        date: 'Feb 2023 - Aug 2023',
        description:
          'Built and maintained front-end and back-end components of an event planning platform on the MERN stack, helping users plan, organise and manage events.',
      },
    ],
    education,
    certifications,
  },

  creator: {
    key: 'creator',
    path: '/creator',
    index: '02',
    label: 'Creative',
    title: 'Creator',
    photo: './images/creator-hero.jpg',
    photoPosition: '62% top', // crop focus: keeps the face in frame
    role: 'Design · Flyers · Content',
    since: ['Creating', 'since', '2021'],
    overviewText:
      'A quick look at the apps and websites I design - tap a screen to open the project.',
    theme: 'dark',
    tagline: 'Flyers, social media and UI - design beyond the screen.',
    intro:
      'This is my creative side. I design flyers, event campaigns and social media visuals, and shape app and web interfaces in Figma. From a poster to a social post to an app screen, I love turning an idea into something people stop and look at.',
    whatIDo:
      'Flyer and poster design, event branding and social media content - plus UI design and prototyping in Figma. Everything I make starts with a story and ends with a design worth sharing.',

    // ── Drone & travel films ─────────────────────────────────────────────
    // For each film, fill ONE of:
    //   youtubeId: the id from a YouTube link (youtube.com/watch?v=THIS_PART) → plays in a popup
    //   video:     a file you put in public/videos/, e.g. './videos/ella.mp4' → previews on hover
    //   href:      any link (Instagram reel, TikTok…) → opens in a new tab
    // poster: optional cover image, e.g. './images/films/ella.jpg'
    // While this list is empty, the whole section stays hidden.
    films: [],

    // ── Flyer designs ────────────────────────────────────────────────────
    // Put images in public/flyers/ and set image: './flyers/your-file.jpg'
    // image opens full screen; optional cover is what the carousel card shows
    // Optional href adds a "View in Figma" link to the full-screen view
    flyers: [
      {
        title: 'Postman API Day & Workshop',
        meta: 'Event flyers · SLIIT FOSS · 2023',
        cover: './flyers/covers/postman.jpg',
        image: './flyers/postman.jpg',
        href: 'https://www.figma.com/file/zpALCbsp5Vvl3FsxH82jDJ/Postman?type=design&node-id=0%3A1&mode=design&t=7p7eeUxC65ZmWKHf-1',
      },
      {
        title: 'DNJ Transport',
        meta: 'Facebook posts · House moving',
        cover: './flyers/covers/dnj-transport.jpg',
        image: './flyers/dnj-transport.jpg',
        href: 'https://www.figma.com/design/MlmLg0mrjLWFLsQcd0ew13/Resume?node-id=0-1&t=gRAa9dgNljcIQBTl-1',
      },
      {
        title: 'CBB Property Services',
        meta: 'Flyer series · Cleaning services',
        cover: './flyers/covers/cbb-property-services.jpg',
        image: './flyers/cbb-property-services.jpg',
        href: 'https://www.figma.com/design/MlmLg0mrjLWFLsQcd0ew13/Resume?node-id=2009-3719&t=gRAa9dgNljcIQBTl-1',
      },
      {
        title: 'Seedevi Family Restaurant',
        meta: 'Flyer series · Job vacancies',
        cover: './flyers/covers/seedevi-restaurant.jpg',
        image: './flyers/seedevi-restaurant.jpg',
        href: 'https://www.figma.com/design/MlmLg0mrjLWFLsQcd0ew13/Resume?node-id=2012-4626&t=IhBJ4SZTlCROZO8h-0',
      },
      {
        title: 'Bashaway',
        meta: 'Event flyers · SLIIT FOSS · 2024',
        cover: './flyers/covers/bashaway.jpg',
        image: './flyers/bashaway.jpg',
        href: 'https://www.figma.com/design/90khkDVsXIF9GL1nQzSlEB/Bashaway?node-id=2796-5291&p=f&t=wFVyySF5l9Puwqcy-0',
      },
    ],

    // ── Social profiles ──────────────────────────────────────────────────
    // Fill handle + href; delete any you don't use.
    socials: [
      {
        label: 'Instagram',
        meta: 'Travel & design',
        handle: '@shavidini_ekanayake',
        href: 'https://www.instagram.com/shavidini_ekanayake/',
      },
      {
        label: 'TikTok',
        meta: 'Short travel clips',
        handle: '@shavidini',
        href: 'https://www.tiktok.com/@shavidini',
      },
      {
        label: 'Facebook',
        meta: 'Profile',
        handle: 'shavi.dilunika',
        href: 'https://www.facebook.com/shavi.dilunika/',
      },
    ],

    // UI / visual design work (shown as "UI design")
    projects: [
      {
        title: 'Path Migration App',
        meta: 'iTelaSoft · Web & mobile UI/UX',
        href: 'https://www.pathmigration.com/',
        image: './images/path-migration.jpg',
      },
      {
        title: 'Loan Application',
        meta: 'UI Design · Prototype',
        href: 'https://www.figma.com/file/6bHiZtNd7J886HEKj33E88/Loan-Application?type=design&node-id=0%3A1&mode=design&t=c6oCN8KKaI6YiCSA-1',
        image: './images/loan-application.jpg',
      },
      {
        title: 'FoodLabs Delivery App',
        meta: 'UI Design · Mobile',
        href: 'https://www.figma.com/file/zfHWGNoGgl7ILOgZRowX0l/FoodLabs?type=design&node-id=0%3A1&mode=design&t=Z1MrIPw48JDy9Nxj-1',
        image: './images/food-delivery.jpg',
      },
      {
        title: 'Consultant Management System',
        meta: 'Full UI/UX & admin module',
      },
      {
        title: 'Invention Publication App',
        meta: 'Mobile UI · Figma',
      },
    ],
    stack: [
      { title: 'Graphic design', meta: 'Illustrator, Photoshop, Canva' },
      {
        title: 'Social media',
        meta: 'Reels, Posts, Stories, Content planning',
      },
      { title: 'UI design', meta: 'Figma, Adobe XD, Webflow' },
    ],
    experience: [
      {
        title: 'iTelaSoft',
        meta: 'Intern UI/UX Engineer',
        date: 'Aug 2023 - Apr 2024',
        description:
          'Designed intuitive web and mobile interfaces, including Path Migration - an Australia-based platform that guides people through applying for migration step by step.',
      },
    ],
    // Optional date: '2023 - Present' shows on the right
    partTime: [
      {
        title: 'DNJ Transport Pty Ltd',
        meta: 'Designer',
        description:
          'Lead all visual identity and brand design initiatives across the company.',
      },
      {
        title: 'Thathume Fashion',
        meta: 'Digital Content Designer',
        description:
          'Design comprehensive marketing collateral that aligns with brand guidelines and strengthens the company’s digital presence.',
      },
      {
        title: 'Ramboda Tea - Ceylon',
        meta: 'Graphic Designer',
        description:
          'Lead the creative execution of all graphic design projects, including product packaging, marketing collateral and digital media.',
      },
      {
        title: 'Seedevi Group Of Company',
        meta: 'Designer',
        description:
          'Create custom job post templates and vacancy announcements that enhanced employer branding.',
      },
    ],
    // Design & community roles (LinkedIn → Volunteering)
    community: [
      {
        title: 'SLIIT Women in FOSS Community',
        meta: 'Design Lead',
        date: 'Feb 2023 - Present',
      },
      {
        title: 'SLIIT FOSS Community',
        meta: 'Design Lead',
        date: 'Feb 2023 - Feb 2024',
      },
      {
        title: 'IEEE WIE Student Branch Affinity Group, SLIIT',
        meta: 'Webmaster',
        date: 'Aug 2022 - Jan 2024',
      },
      {
        title: 'SLIIT FOSS Community',
        meta: 'Editor',
        date: 'Jan 2021 - Dec 2022',
      },
    ],
    education: [],
    certifications: [],
  },
};
