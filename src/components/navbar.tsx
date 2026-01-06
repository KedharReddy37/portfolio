"use client";

import React from "react";
import {
  Navbar as MTNavbar,
  Collapse,
  IconButton,
  Typography,
} from "@material-tailwind/react";
import {
  XMarkIcon,
  Bars3Icon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/solid";
import { useTheme } from "@/contexts/theme-context";

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleOpen = () => setOpen((cur) => !cur);

  React.useEffect(() => {
    window.addEventListener(
      "resize",
      () => window.innerWidth >= 960 && setOpen(false)
    );
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  const handleNavClick =
    (id: string) =>
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      scrollToSection(id);
    };

  return (
    <MTNavbar
      shadow={false}
      fullWidth
      className="border-0 sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300"
    >
      <div className="container mx-auto flex items-center justify-between">
        <Typography
          color="blue-gray"
          className="text-2xl font-bold dark:text-white cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            KEDHAR
          </span>
        </Typography>

        {/* Desktop Menu */}
        <ul className="ml-10 hidden items-center gap-8 lg:flex">
          {["skills", "projects", "resume", "contact"].map((item) => (
            <li key={item}>
              <Typography
                as="a"
                href={`#${item}`}
                variant="paragraph"
                className="font-medium text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                onClick={handleNavClick(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Typography>
            </li>
          ))}
        </ul>

        {/* Desktop Theme Toggle */}
        <div className="hidden items-center gap-4 lg:flex">
          <IconButton
            variant="text"
            color="gray"
            onClick={toggleTheme}
            className="dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300 glow-effect"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
          </IconButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <IconButton
            variant="text"
            color="gray"
            onClick={toggleTheme}
            className="dark:text-white"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? (
              <SunIcon className="h-5 w-5" />
            ) : (
              <MoonIcon className="h-5 w-5" />
            )}
          </IconButton>
          <IconButton
            variant="text"
            color="gray"
            onClick={handleOpen}
            className="ml-auto inline-block dark:text-white"
          >
            {open ? (
              <XMarkIcon strokeWidth={2} className="h-6 w-6" />
            ) : (
              <Bars3Icon strokeWidth={2} className="h-6 w-6" />
            )}
          </IconButton>
        </div>
      </div>

      {/* Mobile Menu */}
      <Collapse open={open}>
        <div className="container mx-auto mt-3 border-t border-gray-200 dark:border-gray-800 px-2 pt-4">
          <ul className="flex flex-col gap-4">
            {["skills", "projects", "resume", "contact"].map((item) => (
              <li key={item}>
                <Typography
                  as="a"
                  href={`#${item}`}
                  variant="paragraph"
                  className="font-medium text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
                  onClick={handleNavClick(item)}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Typography>
              </li>
            ))}
          </ul>
        </div>
      </Collapse>
    </MTNavbar>
  );
}

export default Navbar;
