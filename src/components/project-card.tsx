import Image from "next/image";
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
} from "@material-tailwind/react";

interface ProjectCardProps {
  img: string;
  title: string;
  desc: string;
  githubUrl?: string;
}

export function ProjectCard({ img, title, desc, githubUrl }: ProjectCardProps) {
  return (
    <Card color="transparent" shadow={false} className="hover:scale-105 transition-all duration-300 glow-effect dark:bg-gray-800">
      <CardHeader floated={false} className="mx-0 mt-0 mb-6 h-48 overflow-hidden rounded-lg">
        <Image
          src={img}
          alt={title}
          width={768}
          height={768}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </CardHeader>
      <CardBody className="p-0">
        <a
          href={githubUrl || "#"}
          target={githubUrl ? "_blank" : "_self"}
          rel={githubUrl ? "noopener noreferrer" : undefined}
          className="text-blue-gray-900 dark:text-white transition-colors hover:text-blue-600 dark:hover:text-blue-400"
        >
          <Typography variant="h5" className="mb-2">
            {title}
          </Typography>
        </a>
        <Typography className="mb-6 font-normal !text-gray-500 dark:!text-gray-300">
          {desc}
        </Typography>
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">
            <Button color="gray" size="sm" className="dark:bg-gray-700 dark:text-white hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors">
              View on GitHub
            </Button>
          </a>
        )}
        {!githubUrl && (
          <Button color="gray" size="sm" className="dark:bg-gray-700 dark:text-white hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors">
            see details
          </Button>
        )}
      </CardBody>
    </Card>
  );
}

export default ProjectCard;
