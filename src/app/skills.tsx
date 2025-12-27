"use client";

import { Typography } from "@material-tailwind/react";
import {
  RectangleGroupIcon,
  FingerPrintIcon,
  SwatchIcon,
  HashtagIcon,
  EyeIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/solid";
import { SkillCard } from "@/components";

const SKILLS = [
  {
    icon: RectangleGroupIcon,
    title: "Programming Languages",
    children:
      "Java, JavaScript, Python - Strong foundation in object-oriented programming concepts and problem-solving skills.",
  },
  {
    icon: FingerPrintIcon,
    title: "Frameworks & Technologies",
    children:
      "Spring, Spring Boot, Hibernate, JSP, Servlets, REST APIs, Microservices - Expertise in building scalable enterprise applications.",
  },
  {
    icon: SwatchIcon,
    title: "Web Development",
    children:
      "HTML5, CSS3, JavaScript, JDBC, J2EE - Creating responsive and interactive web applications with modern frontend technologies.",
  },
  {
    icon: HashtagIcon,
    title: "Databases",
    children:
      "MySQL, Oracle - Designing and managing relational databases with optimized queries and data integrity.",
  },
  {
    icon: EyeIcon,
    title: "Developer Tools",
    children:
      "Eclipse, IntelliJ IDEA, Apache Tomcat, Maven, Git, GitHub - Proficient in development environments and version control systems.",
  },
  {
    icon: DocumentTextIcon,
    title: "Core Concepts",
    children:
      "Object-Oriented Programming (OOPs), MVC Architecture, CRUD Operations, SDLC, Problem Solving - Strong understanding of software engineering principles.",
  },
];

export function Skills() {
  return (
    <section id="skills" className="px-8 bg-gray-50 dark:bg-gray-800 py-16 transition-colors duration-300">
      <div className="container mx-auto mb-20 text-center">
        <Typography color="blue-gray" className="mb-2 font-bold uppercase dark:text-white">
          my skills
        </Typography>
        <Typography variant="h1" color="blue-gray" className="mb-4 dark:text-white">
          What I do
        </Typography>
        <Typography
          variant="lead"
          className="mx-auto w-full !text-gray-500 dark:!text-gray-300 lg:w-10/12"
        >
          Skilled in building and deploying scalable web applications using Java, Spring Boot, Hibernate, and modern web technologies. Passionate about writing clean, efficient, and maintainable code.
        </Typography>
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((props, idx) => (
          <SkillCard key={idx} {...props} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
