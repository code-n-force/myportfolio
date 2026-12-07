/* ==========================================================================
   ALL SITE CONTENT LIVES HERE.
   Everything below is PLACEHOLDER text — replace it with your own details.
   HTML is allowed inside the longer text fields (e.g. <a href="...">links</a>).
   ========================================================================== */

window.CONTENT = {
  name: 'Danny Liu',
  email: 'hello@example.com', // TODO: your email
  resume: 'resume.pdf', // TODO: drop your resume.pdf next to index.html

  // name must be one of: GitHub, Linkedin, Twitter, Instagram, Codepen
  socialMedia: [
    { name: 'GitHub', url: 'https://github.com/' },
    { name: 'Instagram', url: 'https://www.instagram.com/' },
    { name: 'Twitter', url: 'https://twitter.com/' },
    { name: 'Linkedin', url: 'https://www.linkedin.com/' },
    { name: 'Codepen', url: 'https://codepen.io/' },
  ],

  navLinks: [
    { name: 'About', url: '#about' },
    { name: 'Experience', url: '#jobs' },
    { name: 'Work', url: '#projects' },
    { name: 'Contact', url: '#contact' },
    { name: 'Blog', url: 'blog.html' },
  ],

  // Blog page heading. The posts themselves are listed in js/posts.js
  blog: {
    title: 'Blog',
    subtitle: 'thoughts, notes and things I’ve learned',
  },

  hero: {
    intro: 'Hi, my name is',
    tagline: 'I build things for the web.',
    description:
      'I’m a software engineer who enjoys turning ideas into fast, accessible, and thoughtfully designed products. Currently, I’m focused on building great experiences at <a href="https://example.com/">Your Company</a>.',
    cta: { text: 'Get In Touch', url: '#contact' },
  },

  about: {
    title: 'About Me',
    paragraphs: [
      'Hello! My name is Danny and I enjoy creating things that live on the internet. Replace this paragraph with how you got started — the first thing you built, what hooked you, and what you learned from it.',
      'Fast-forward to today, and I’ve had the privilege of working at <a href="https://example.com/">a company</a>, <a href="https://example.com/">a start-up</a>, and <a href="https://example.com/">an agency</a>. Describe what your main focus is these days.',
      'Here are a few technologies I’ve been working with recently:',
    ],
    skills: ['JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Node.js', 'Python'],
    photo: 'images/me.svg', // TODO: replace with your photo, e.g. images/me.jpg (square works best)
  },

  jobs: {
    title: 'Where I’ve Worked',
    items: [
      {
        company: 'Company One',
        title: 'Senior Engineer',
        url: 'https://example.com/',
        range: 'January 2024 - Present',
        bullets: [
          'Describe what you delivered here and the impact it had on the product or the team.',
          'Mention the technologies, systems, or platforms you worked with day to day.',
          'Call out collaboration: who you worked with and how you communicated across teams.',
        ],
      },
      {
        company: 'Company Two',
        title: 'Software Engineer',
        url: 'https://example.com/',
        range: 'June 2021 - December 2023',
        bullets: [
          'A concrete accomplishment, ideally with a number attached to it.',
          'A project you owned from start to finish and what made it challenging.',
          'Something you improved: performance, accessibility, developer experience, or process.',
        ],
      },
      {
        company: 'Company Three',
        title: 'Junior Developer',
        url: 'https://example.com/',
        range: 'July 2019 - May 2021',
        bullets: [
          'What you built and shipped in your first role.',
          'What you learned and how you grew as an engineer.',
        ],
      },
      {
        company: 'Company Four',
        title: 'Engineering Intern',
        url: 'https://example.com/',
        range: 'May - August 2018',
        bullets: [
          'The feature or project you contributed to during the internship.',
          'The tools and practices you picked up along the way.',
        ],
      },
    ],
  },

  featured: {
    title: 'Some Things I’ve Built',
    items: [
      {
        title: 'Featured Project One',
        description:
          'A short description of your best project. Explain what it does, who it is for, and what makes it interesting. Keep it to two or three sentences.',
        tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
        github: 'https://github.com/',
        external: 'https://example.com/',
        image: 'images/project.svg', // TODO: replace with a screenshot (about 700px wide)
      },
      {
        title: 'Featured Project Two',
        description:
          'Another project you are proud of. Mention the problem it solves and any notable results — users, downloads, stars, or performance gains.',
        tech: ['Next.js', 'Tailwind CSS', 'Vercel'],
        github: 'https://github.com/',
        external: 'https://example.com/',
        image: 'images/project.svg',
      },
      {
        title: 'Featured Project Three',
        description:
          'A third highlight. This could be an open-source tool, a client site, or a side project that taught you something new.',
        tech: ['Python', 'FastAPI', 'Docker'],
        github: 'https://github.com/',
        external: 'https://example.com/',
        image: 'images/project.svg',
      },
    ],
  },

  projects: {
    title: 'Other Noteworthy Projects',
    // The first 6 are shown; the rest appear after clicking "Show More".
    items: [
      {
        title: 'Project Alpha',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['React', 'Express', 'MongoDB'],
        github: 'https://github.com/',
        external: 'https://example.com/',
      },
      {
        title: 'Project Beta',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['Vue', 'Firebase'],
        github: 'https://github.com/',
        external: '',
      },
      {
        title: 'Project Gamma',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['Python', 'Pandas'],
        github: 'https://github.com/',
        external: '',
      },
      {
        title: 'Project Delta',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['Node.js', 'GraphQL'],
        github: '',
        external: 'https://example.com/',
      },
      {
        title: 'Project Epsilon',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['HTML', 'SCSS', 'JavaScript'],
        github: 'https://github.com/',
        external: 'https://example.com/',
      },
      {
        title: 'Project Zeta',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['Go', 'Docker'],
        github: 'https://github.com/',
        external: '',
      },
      {
        title: 'Project Eta',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['Swift', 'iOS'],
        github: 'https://github.com/',
        external: '',
      },
      {
        title: 'Project Theta',
        description: 'One or two sentences about what this project is and why you built it.',
        tech: ['Rust', 'WebAssembly'],
        github: 'https://github.com/',
        external: '',
      },
    ],
  },

  contact: {
    overline: 'What’s Next?',
    title: 'Get In Touch',
    text: 'My inbox is always open. Whether you have a question, an opportunity, or just want to say hi, I’ll try my best to get back to you!',
    button: 'Say Hello',
  },
};
