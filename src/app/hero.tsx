"use client";

import { Typography } from "@material-tailwind/react";

function Hero() {
  return (
    <header id="hero" className="bg-white dark:bg-gray-900 p-8 transition-colors duration-300 animate-fade-in">
      <div className="container mx-auto flex h-full min-h-[60vh] w-full items-center justify-center">
        <div className="w-full max-w-4xl text-center lg:text-left">
          <Typography
            variant="h1"
            color="blue-gray"
            className="mb-4 lg:text-5xl !leading-tight text-3xl dark:text-white"
          >
            Welcome to my Web <br /> Development Portfolio!
          </Typography>
          <Typography
            variant="lead"
            className="mb-4 !text-gray-500 dark:!text-gray-300"
          >
            I&apos;m <strong>Siddi Reddy Kedharnath Reddy</strong>, a motivated and detail-oriented B.Tech in Computer Science student seeking an opportunity as a Software Engineer / Full Stack Java Developer. Based in Kurnool, Andhra Pradesh. Skilled in building and deploying scalable web applications using Java, Spring Boot, Hibernate, JSP, JDBC, Servlets, and MySQL.
          </Typography>
          <div className="flex flex-col gap-2 mt-6">
            <Typography variant="small" className="font-normal !text-gray-700 dark:!text-gray-300">
              <strong>Phone:</strong> 7337278837
            </Typography>
            <Typography variant="small" className="font-normal !text-gray-700 dark:!text-gray-300">
              <strong>Email:</strong>{" "}
              <a href="mailto:kedharsiddi37@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline transition-colors">
                kedharsiddi37@gmail.com
              </a>
            </Typography>
            <Typography variant="small" className="font-normal !text-gray-700 dark:!text-gray-300">
              <strong>LinkedIn:</strong>{" "}
              <a href="https://www.linkedin.com/in/kedharnath-reddy-2524b124a/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline transition-colors">
                linkedin.com/in/kedharnath-reddy-2524b124a/
              </a>
            </Typography>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
