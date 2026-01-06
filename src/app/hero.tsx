"use client";

import Image from "next/image";
import { Typography } from "@material-tailwind/react";

function Hero() {
  return (
    <header id="hero" className="bg-white dark:bg-gray-900 p-8 transition-colors duration-300 animate-fade-in">
      <div className="container mx-auto grid h-full gap-10 min-h-[60vh] w-full grid-cols-1 items-center lg:grid-cols-2">
        <div className="row-start-2 lg:row-auto flex flex-col justify-center">
          <Typography
            variant="h1"
            color="blue-gray"
            className="mb-4 lg:text-5xl !leading-tight text-3xl dark:text-white"
          >
            Welcome to my Web <br /> Development Portfolio!
          </Typography>
          <Typography
            variant="lead"
            className="mb-4 !text-gray-500 dark:!text-gray-300 md:pr-16 xl:pr-28"
          >
            I&apos;m <strong><span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-extrabold">KEDHAR</span></strong>, a motivated and detail-oriented B.Tech in Computer Science student seeking an opportunity as a Software Engineer / Full Stack Java Developer. Based in Kurnool, Andhra Pradesh. Skilled in building and deploying scalable web applications using Java, Spring Boot, Hibernate, JSP, JDBC, Servlets, and MySQL.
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
              <a href="https://www.linkedin.com/in/kedharnath-reddy-siddi-reddy-2524b124a/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline transition-colors">
                linkedin.com/in/kedharnath-reddy-siddi-reddy-2524b124a/
              </a>
            </Typography>
            <Typography variant="small" className="font-normal !text-gray-700 dark:!text-gray-300">
              <strong>Instagram:</strong>{" "}
              <a href="https://www.instagram.com/kedharreddy_/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline transition-colors">
                @kedharreddy_
              </a>
            </Typography>
          </div>
        </div>
        <div className="row-start-1 lg:row-auto flex items-center justify-center lg:justify-end">
          <div className="relative w-full max-w-lg">
            <Image
              width={600}
              height={800}
              alt="KEDHAR - Software Developer"
              src="/image/kedharimg.jpg"
              className="w-full h-auto object-cover rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300"
              priority
              quality={95}
              onError={(e) => {
                // Fallback if image doesn't exist - try different formats
                const target = e.target as HTMLImageElement;
                const src = target.src;
                if (src.includes('.jpg')) {
                  target.src = src.replace('.jpg', '.jpeg');
                } else if (src.includes('.jpeg')) {
                  target.src = src.replace('.jpeg', '.png');
                }
              }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
