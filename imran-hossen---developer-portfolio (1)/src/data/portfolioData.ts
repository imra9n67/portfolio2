import portraitImg from '../assets/images/imran_user_photo.jpg';
import project1Img from '../assets/images/project_dashboard_1787223696319.jpg';
import project2Img from '../assets/images/project_food_app_1787223708219.jpg';
import project3Img from '../assets/images/project_portfolio_1787223721008.jpg';
import { Project, Skill } from '../types';

export const PERSONAL_INFO = {
  name: 'Imran Hossen',
  firstName: 'Imran',
  lastName: 'Hossen',
  title: 'Web Developer',
  tagline: 'Hi, I\'m',
  bioShort: "I’m a passionate fresher web developer with a strong foundation in HTML, CSS, JavaScript, and networking. I use Git and GitHub to manage my projects and continuously improve my skills through hands-on development. I’m eager to learn, solve problems, and create responsive, user-friendly digital experiences.",
  bioFull: "I'm an enthusiastic web developer and fresher with a strong focus on creating clean, efficient, and user-friendly websites. I have a solid foundation in HTML, CSS, JavaScript, Git & GitHub version control, and CCNA networking fundamentals. I love building practical projects and turning ideas into responsive digital experiences.",
  phone: '+880 1961-631361',
  email: 'imranhossen2005d@gmail.com',
  address: 'Rajbari, Dhaka, Bangladesh',
  handle: '@imranhossen.dev',
  location: 'Rajbari, Dhaka, Bangladesh (Available Worldwide Remote)',
  socials: {
    github: 'https://github.com/imra9n67',
    linkedin: 'https://linkedin.com/in/imranhossen',
    instagram: 'https://instagram.com/imranhossen',
  },
  avatar: portraitImg,
  status: 'Available for freelance & entry-level roles',
  stats: [
    { label: 'Experience', value: 'Fresher' },
    { label: 'Projects Built', value: '2+' },
    { label: 'Technologies', value: '5' },
    { label: 'Commitment', value: '100%' },
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'first-projects',
    title: 'First Projects',
    description: 'A clean and responsive web project crafted using pure HTML and CSS with modern layout techniques and styling.',
    longDescription: 'A foundational web project built entirely with semantic HTML5 and modern CSS3. Demonstrates clean markup structure, responsive design principles with Flexbox and CSS Grid, cross-browser compatibility, and polished visual styling.',
    image: project1Img,
    tags: ['HTML5', 'CSS3', 'Responsive Design'],
    features: [
      'Built with pure HTML5 semantic elements and modern CSS3',
      'Pixel-perfect responsive layout across all device viewports',
      'Clean, organized CSS architecture and styling',
      'Fast loading speed with lightweight structure'
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/imra9n67/first-assignment',
  },
  {
    id: 'food-delivery-app',
    title: 'Food Delivery App',
    description: 'A modern food delivery application built with React, state management, interactive cart, and Firebase backend.',
    longDescription: 'An intuitive, full-featured web application for ordering culinary delights. Built using React and styled with modern responsive utility classes, this platform provides real-time meal filtering, dynamic shopping cart calculation, interactive order checkout, and Firebase integration.',
    image: project2Img,
    tags: ['React', 'Firebase', 'Tailwind CSS', 'State Management'],
    features: [
      'Interactive restaurant menus with instant category filtering',
      'Real-time cart state with persistent localStorage sync',
      'Order status tracker with estimated delivery calculation',
      'Smooth micro-interactions and animated UI transitions'
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/imra9n67/food-delivery-react',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'This portfolio website built using HTML, CSS, and JavaScript to showcase modern UI work, projects, and design aesthetics.',
    longDescription: 'A custom personal portfolio designed to reflect a high-end dark aesthetic with golden-orange accents. Crafted with clean architecture, accessible interactive components, smooth scroll navigation, and client-side contact validation.',
    image: project3Img,
    tags: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design'],
    features: [
      'Custom dark theme color system (#1B232C + #F5A000)',
      'Circular portrait frame with decorative orbital dots and ambient glow',
      'Interactive project modal viewers and client-side form validation',
      'Smooth scrolling navigation with active section highlighting'
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/imra9n67/developer-portfolio',
  },
];

export const PRIMARY_SKILLS: Skill[] = [
  {
    id: 'html',
    name: 'HTML',
    description: 'Expertise in semantic HTML5 markup, web accessibility (WCAG), and modern document structures.',
    iconName: 'html',
    category: 'frontend',
    proficiency: 95,
  },
  {
    id: 'css',
    name: 'CSS',
    description: 'Advanced CSS3 styling, Flexbox, CSS Grid, responsive design principles, and custom animations.',
    iconName: 'css',
    category: 'frontend',
    proficiency: 92,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    description: 'Proficient in modern ES6+ JavaScript, DOM manipulation, asynchronous programming, and interactive UI logic.',
    iconName: 'javascript',
    category: 'frontend',
    proficiency: 90,
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    description: 'Version control, repository management, branching workflows, pull requests, and collaboration.',
    iconName: 'git',
    category: 'tools',
    proficiency: 88,
  },
  {
    id: 'ccna',
    name: 'CCNA',
    description: 'Networking fundamentals, IP addressing & subnetting, routing, switching, VLANs, and network security protocols.',
    iconName: 'network',
    category: 'tools',
    proficiency: 85,
  },
];

export const ADDITIONAL_SKILLS: Skill[] = [];

