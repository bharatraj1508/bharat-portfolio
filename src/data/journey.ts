import n1 from "../assets/Journey/nemscaf/n1.webp";
import n2 from "../assets/Journey/nemscaf/n2.webp";
import n3 from "../assets/Journey/nemscaf/n3.webp";
import n4 from "../assets/Journey/nemscaf/n4.webp";
import g1 from "../assets/Journey/Guhuza/g1.webp";
import g2 from "../assets/Journey/Guhuza/g2.webp";
import g3 from "../assets/Journey/Guhuza/g3.webp";
import g4 from "../assets/Journey/Guhuza/g4.webp";
import h1 from "../assets/Journey/Humber/h1.webp";
import h2 from "../assets/Journey/Humber/h2.webp";
import h3 from "../assets/Journey/Humber/h3.webp";
import h4 from "../assets/Journey/Humber/h4.webp";

export type Chapter = {
  when: string;
  role: string;
  place: string;
  text?: string;
  bullets?: string[];
  images?: string[];
};

/** Newest first. Add a chapter by adding an object here. */
export const journey: Chapter[] = [
  {
    when: "2025 – Present",
    role: "Team Lead · Senior Full Stack Developer",
    place: "Evolvan",
    text: "Leading development and delivery across the stack.",
    bullets: [
      "Leading a team of developers, driving architecture decisions and ensuring high-quality, on-time delivery.",
      "Building and maintaining full stack applications across the front end and back end.",
      "Mentoring team members and conducting code reviews to uphold best practices.",
    ],
  },
  {
    when: "2024",
    role: "Built and shipped NEMSCAF",
    place: "Open-source npm package",
    text: "Developed a CLI tool that scaffolds a Node.js, Express and MongoDB boilerplate, published as an npm package so anyone can generate a project with a single command.",
    images: [n1, n2, n3, n4],
  },
  {
    when: "Early 2023",
    role: "Capstone at Guhuza",
    place: "iOS · SwiftUI",
    text: "Joined Guhuza, an innovative project, as my capstone. I built the front end in SwiftUI, handled responses as the API changed, and migrated the API layer to a newer version.",
    images: [g1, g2, g3, g4],
  },
  {
    when: "2022",
    role: "Moved to Canada",
    place: "Humber College, Toronto",
    text: "Moved to Canada to study Information Technology Solutions at Humber College. Along the way I learned AngularJS, React, Tailwind CSS, machine learning, data analysis, Android and iOS.",
    images: [h1, h2, h3, h4],
  },
  {
    when: "May 2020",
    role: "BE, Computer Science & Engineering",
    place: "Chandigarh University",
    text: "Graduated having studied software development, operating system architecture, information security and more.",
    bullets: [
      "Completed my Bachelor's degree in Computer Science and Engineering.",
      "Joined Open Access Technology India as a Junior Developer.",
      "Left the role to pursue higher studies.",
    ],
  },
  {
    when: "Jan 2020",
    role: "Intern",
    place: "Open Access Technology India",
    text: "Joined OATI as an intern, responsible for:",
    bullets: [
      "Troubleshooting and resolving ongoing product issues for optimal functionality and performance.",
      "Designing user-friendly front-end interfaces with HTML, CSS and JavaScript.",
      "Unit and regression testing to find and fix errors and raise product quality.",
    ],
  },
  {
    when: "2014 – 2016",
    role: "Where it started",
    place: "School → Chandigarh University",
    bullets: [
      "Completed higher education in 2014.",
      "Completed secondary education in 2016.",
      "Enrolled at Chandigarh University for a Bachelor's in Computer Science and Engineering.",
    ],
  },
];
