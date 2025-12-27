"use client";

import { ProjectCard } from "@/components";
import { Typography } from "@material-tailwind/react";
import { getImagePrefix } from "../../utils/utils";

const PROJECTS = [
  {
    img: `${getImagePrefix()}image/blog-1.svg`,
    title: "Online Food Delivery Web Application (Zomato Clone)",
    desc: "Developed a full-stack web application using Java, JSP, Servlets, JDBC, Spring Boot, and MySQL for online food ordering and delivery tracking. Designed a responsive frontend with HTML, CSS, and JavaScript. Implemented secure user authentication, session management, and role-based access control. Built RESTful APIs to manage CRUD operations and integrated MVC architecture for modular and maintainable code.",
    githubUrl: "https://github.com/KedharReddy3237/ZomatoClone.git",
  },
  {
    img: `${getImagePrefix()}image/blog4.svg`,
    title: "Online Book Store Web Application",
    desc: "Built a Java EE-based e-commerce application for managing books, users, and transactions using JSP, Servlets, Hibernate, and MySQL. Integrated Hibernate ORM for database operations and optimized performance with pagination and validation. Applied MVC architecture to separate logic and presentation layers, improving scalability and maintainability.",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-28 px-8 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto mb-20 text-center">
        <Typography variant="h2" color="blue-gray" className="mb-4 dark:text-white">
          My Projects
        </Typography>
        <Typography
          variant="lead"
          className="mx-auto w-full px-4 font-normal !text-gray-500 dark:!text-gray-300 lg:w-6/12"
        >
          Explore my full-stack Java projects showcasing expertise in Spring Boot, Hibernate, REST APIs, and modern web development technologies.
        </Typography>
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2">
        {PROJECTS.map((props, idx) => (
          <ProjectCard key={idx} {...props} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
