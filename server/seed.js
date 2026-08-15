// Run with: npm run seed
// Wipes experience/projects/posts and inserts your portfolio content.

import mongoose from "mongoose";
import dotenv from "dotenv";
import Experience from "./models/Experience.js";
import Project from "./models/Project.js";
import Post from "./models/Post.js";

dotenv.config();

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/darshan-folio-v2";

const experience = [
  {
    company: "Rumango Software Pvt Ltd",
    companyUrl: "",
    role: "Full-Stack Developer",
    range: "2025 — Present",
    bullets: [
      "Develop and maintain full-stack web applications using Angular, React, Spring Boot, Node.js, Express, and MongoDB.",
      "Build frontend features, backend services, REST APIs, and database-driven functionality while working with the development team to deliver application features.",
    ],
    stack: [
      "Angular",
      "Spring Boot",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    order: 1,
  },

  {
    company: "Freelancer",
    companyUrl: "",
    role: "Full-Stack Developer",
    range: "2024 — 2025",
    bullets: [
      "Designed and developed websites and web applications for clients with a focus on modern UI/UX and responsive experiences.",
      "Built frontend interfaces and integrated backend services, REST APIs, and databases to deliver complete web solutions.",
    ],
    stack: [
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
    ],
    order: 2,
  },
];

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application developed to provide a complete online shopping experience, including modern user interfaces, product functionality, backend services, REST APIs, and database integration.",
    stack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST APIs",
      "JavaScript",
    ],
    liveUrl: "",
    repoUrl: "",
    highlight:
      "Full-stack e-commerce platform with a modern shopping experience and scalable backend architecture.",
    order: 1,
  },

  {
    title: "NIMB — Banking Project",
    description:
      "A banking project developed for a Nepal-based banking client. Worked on web application functionality, backend services, REST API integration, and database-driven features with a focus on reliable and user-friendly banking solutions.",
    stack: [
      "Angular",
      "Spring Boot",
      "REST APIs",
      "MongoDB",
      "JavaScript",
    ],
    liveUrl: "",
    repoUrl: "",
    highlight:
      "Banking application developed for a Nepal client, involving frontend, backend, API integration, and database functionality.",
    order: 2,
  },

  {
    title: "Freelancing & Portfolio Business",
    description:
      "A collection of freelance web development and portfolio projects created for clients and businesses. Focused on modern UI/UX design, responsive websites, frontend development, backend integration, and delivering complete web solutions.",
    stack: [
      "React",
      "JavaScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Figma",
      "UI/UX",
    ],
    liveUrl: "",
    repoUrl: "",
    highlight:
      "Freelance web development work combining modern UI/UX design with full-stack development for businesses and personal brands.",
    order: 3,
  },
];

const posts = [
  {
    title: "Building Modern Full-Stack Web Applications",
    year: "2026",
    url: "",
    order: 1,
  },

  {
    title: "Modern UI/UX Design with Figma and React",
    year: "2025",
    url: "",
    order: 2,
  },
];

async function run() {
  await mongoose.connect(MONGO_URI);

  await Promise.all([
    Experience.deleteMany({}),
    Project.deleteMany({}),
    Post.deleteMany({}),
  ]);

  await Experience.insertMany(experience);
  await Project.insertMany(projects);
  await Post.insertMany(posts);

  console.log(
    `Seeded ${experience.length} experience entries, ${projects.length} projects, ${posts.length} posts.`
  );

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});