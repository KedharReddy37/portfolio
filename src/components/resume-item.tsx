import { Card, Typography } from "@material-tailwind/react";

interface ResumeItemProps {
  icon: React.ElementType;
  children: React.ReactNode;
}

export function ResumeItem({ icon: Icon, children }: ResumeItemProps) {
  return (
    <div className="flex items-start gap-4 hover:translate-x-2 transition-transform duration-300">
      <Card
        color="gray"
        className="h-12 w-12 shrink-0 items-center justify-center !rounded-lg dark:bg-gray-700 dark:text-white transition-colors duration-300"
      >
        <Icon className="h-6 w-6" strokeWidth={2} />
      </Card>
      <Typography className="w-full font-normal !text-gray-500 dark:!text-gray-300">
        {children}
      </Typography>
    </div>
  );
}

export default ResumeItem;
