import { Card, CardBody, Typography } from "@material-tailwind/react";

interface SkillCardProps {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}

export function SkillCard({ icon: Icon, title, children }: SkillCardProps) {
  return (
    <Card color="transparent" shadow={false} className="hover:scale-105 transition-transform duration-300 glow-effect">
      <CardBody className="grid justify-center text-center">
        <div className="mx-auto mb-6 grid h-12 w-12 place-items-center rounded-full bg-gray-900 dark:bg-blue-600 p-2.5 text-white shadow-lg transition-colors duration-300">
          <Icon className="h-6 w-6" strokeWidth={2} />
        </div>
        <Typography variant="h5" color="blue-gray" className="mb-2 dark:text-white">
          {title}
        </Typography>
        <Typography className="px-8 font-normal !text-gray-500 dark:!text-gray-300">
          {children}
        </Typography>
      </CardBody>
    </Card>
  );
}

export default SkillCard;
