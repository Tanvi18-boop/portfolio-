import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot, FaJava, FaEye, FaJs, FaGamepad, FaPython, FaShieldAlt, FaBrain } from 'react-icons/fa';

import profileImg from '../IMG_1457.JPG';
import EMS1 from '../EMS1.png';
import portfolio_img from '../portfolio_img.png';
import Spam3 from '../Spam3.png';
import sudoku2 from '../sudoku2.png';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Vite']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express', 'Spring Boot', 'REST APIs']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', 'PostgreSQL', 'MySQL', 'SQL Server']
  },
  {
    title: 'Core Concepts',
    icon: FaBrain,
    description: 'Strong foundation in software engineering principles and problem-solving.',
    tags: ['OOP', 'DSA', 'DBMS', 'CRUD Operations']
  },
  {
    title: 'Cloud & DevOps',
    icon: FaCloud,
    description: 'Deploying and managing applications in cloud environments.',
    tags: ['AWS', 'Docker', 'Kubernetes', 'Git & GitHub']
  },
];



export const projects = [
  {
    title: "Employee Management System - EMS",
    description: "A Java and React.js app for managing employee records with full CRUD operations.  ",
    image: EMS1,
    tech: ["Java", "OOP", "React", "MySQL"],
    icons: [FaJava, FaNodeJs, FaDatabase , FaReact],
    demo: "#",
    code: "#",
  },
  {
    title: "Sudoku Solver",
    description: "A web app that scans Sudoku puzzles from images and solves them using backtracking.",
    image: sudoku2,
    tech: ["JavaScript", "OpenCV.js", "Tailwind", "DFS Backtracking"],
    icons: [FaJs, FaEye, FaRobot , FaCode],
    demo: "#",
    code: "#",
  },
  {
    title: "Student Records API",
    description: "A full-stack app with REST APIs and MongoDB for managing student records.",
    image: null,
    tech: ["Node.js", "Express.js", "MongoDB", "REST API"],
    icons: [FaNodeJs, FaServer, FaCode, FaDatabase],
    demo: "#",
    code: "#",
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase projects, skills, and blogs with dark/light mode support.",
    image: portfolio_img,
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    icons: [FaReact, FaCloud],
    demo: "#",
    code: "#",
  },
  {
    title: "Mastermind Game (C++)",
    description: "A C++ code-breaking game built at an IIT Bombay bootcamp with feedback on matched digits and positions.",
    image: null,
    tech: ["C++", "Game Logic", "Problem Solving"],
    icons: [FaCode, FaGamepad],
    demo: "#",
    code: "#",
  },
  {
    title: "SpamShield AI",
    description: "An ML-powered spam detector with bulk CSV analysis, history tracking, and performance metrics.",
    image: Spam3,
    tech: ["Python", "Streamlit", "Machine Learning", "NLP"],
    icons: [FaPython, FaRobot, FaShieldAlt],
    demo: "#",
    code: "#",
  }
];


// export const workData = [
//   {
//     role: "Senior Frontend Developer",
//     company: "TechCorp Inc.",
//     duration: "2020 - Present",
//     description:
//       "Leading frontend development for enterprise clients, implementing modern frameworks, and mentoring junior developers.",
//     color: "purple"
//   },
//   {
//     role: "Web Developer",
//     company: "Digital Solutions LLC",
//     duration: "2018 - 2020",
//     description:
//       "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization.",
//     color: "pink"
//   },
//   {
//     role: "Junior Developer",
//     company: "StartUp Ventures",
//     duration: "2016 - 2018",
//     description:
//       "Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
//     color: "blue"
//   }
// ];
