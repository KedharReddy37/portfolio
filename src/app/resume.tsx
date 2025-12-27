"use client";

import { Typography, Button } from "@material-tailwind/react";
import {
  ChartBarIcon,
  PuzzlePieceIcon,
  CursorArrowRaysIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import { ResumeItem } from "@/components";

const RESUME_ITEMS = [
  {
    icon: ChartBarIcon,
    children: "B.Tech in Computer Science, Mallareddy University, Hyderabad (2021–2025) - CGPA: 7.43",
  },
  {
    icon: PuzzlePieceIcon,
    children: "Full Stack Web Development – TAP Academy (2025): Completed hands-on training in Core Java, Advanced Java (JDBC, J2EE, Servlets, JSP), Spring, Hibernate, MySQL, and front-end development.",
  },
  {
    icon: CursorArrowRaysIcon,
    children: "Class 12th, RACE Junior College, Kurnool (2019–2021) - CGPA: 9.39 | Class 10th, Montessori High School, Kurnool (2019) - CGPA: 10",
  },
];

export function Resume() {
  return (
    <section id="resume" className="px-8 py-24 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <div className="col-span-1">
          <Typography variant="h2" color="blue-gray" className="dark:text-white">
            My Resume
          </Typography>
          <Typography className="mb-4 mt-3 w-9/12 font-normal !text-gray-500 dark:!text-gray-300">
            Motivated and detail-oriented B.Tech in Computer Science student seeking an opportunity as a Software Engineer / Full Stack Java Developer. Skilled in building and deploying scalable web applications using Java, Spring Boot, Hibernate, JSP, JDBC, Servlets, and MySQL. Strong foundation in OOPs concepts, MVC architecture, RESTful APIs, and microservices.
          </Typography>
          <Button
            variant="text"
            color="gray"
            className="flex items-center gap-2 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            view more
            <ArrowRightIcon
              strokeWidth={3}
              className="h-3.5 w-3.5 text-gray-900 dark:text-white"
            />
          </Button>
        </div>
        <div className="col-span-1 grid gap-y-6 lg:ml-auto pr-0 lg:pr-12 xl:pr-32">
          {RESUME_ITEMS.map((props, idx) => (
            <ResumeItem key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Resume;
