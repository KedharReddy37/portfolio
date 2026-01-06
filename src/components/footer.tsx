import { Typography, IconButton } from "@material-tailwind/react";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-10 px-8 pt-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto">
        <div className="mt-16 flex flex-wrap items-center justify-center gap-y-4 border-t border-gray-200 dark:border-gray-700 py-6 md:justify-between">
          <Typography className="text-center font-normal !text-gray-700 dark:!text-gray-300">
            &copy; {CURRENT_YEAR} <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-bold">KEDHAR</span>. All rights reserved.
          </Typography>
          <div className="flex gap-4 items-center">
            <a 
              href="https://www.linkedin.com/in/kedharnath-reddy-siddi-reddy-2524b124a/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <IconButton variant="text" color="gray" className="dark:text-white">
                <i className="fa-brands fa-linkedin text-lg" />
              </IconButton>
            </a>
            <a 
              href="https://www.instagram.com/kedharreddy_/?utm_source=ig_web_button_share_sheet" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
            >
              <IconButton variant="text" color="gray" className="dark:text-white">
                <i className="fa-brands fa-instagram text-lg" />
              </IconButton>
            </a>
            <a 
              href="https://github.com/KedharReddy3237" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <IconButton variant="text" color="gray" className="dark:text-white">
                <i className="fa-brands fa-github text-lg" />
              </IconButton>
            </a>
            <a 
              href="mailto:kedharsiddi37@gmail.com"
              className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <IconButton variant="text" color="gray" className="dark:text-white">
                <i className="fa-solid fa-envelope text-lg" />
              </IconButton>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
