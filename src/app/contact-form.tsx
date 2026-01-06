"use client";

import {
  Typography,
  Card,
  CardBody,
  Radio,
  Input,
  Textarea,
  Button,
  IconButton,
} from "@material-tailwind/react";
import { EnvelopeIcon, PhoneIcon, TicketIcon } from "@heroicons/react/24/solid";

export function ContactForm() {
  return (
    <section id="contact" className="px-8 py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto mb-20 text-center">
        <Typography variant="h1" color="blue-gray" className="mb-4 dark:text-white">
          Contact Us
        </Typography>
        <Typography
          variant="lead"
          className="mx-auto w-full lg:w-5/12 !text-gray-500 dark:!text-gray-300"
        >
          Looking for a Software Engineer / Full Stack Java Developer? Feel free to reach out through the contact form or connect with me directly.
        </Typography>
      </div>
      <div>
        <Card shadow={true} className="container mx-auto border border-gray/50 dark:border-gray-700 dark:bg-gray-800">
          <CardBody className="grid grid-cols-1 lg:grid-cols-7 md:gap-10">
            <div className="w-full col-span-3 rounded-lg h-full py-8 p-5 md:p-16 bg-gray-900">
              <Typography variant="h4" color="white" className="mb-2">
                Contact Information
              </Typography>
              <Typography
                variant="lead"
                className="mx-auto mb-8 text-base !text-gray-400"
              >
                Fill up the form and I&apos;ll get back to you within 24 hours.
              </Typography>
              <div className="flex gap-5">
                <PhoneIcon className="h-6 w-6 text-white" />
                <Typography variant="h6" color="white" className="mb-2">
                  7337278837
                </Typography>
              </div>
              <div className="flex my-2 gap-5">
                <EnvelopeIcon className="h-6 w-6 text-white" />
                <a href="mailto:kedharsiddi37@gmail.com">
                  <Typography variant="h6" color="white" className="mb-2 hover:underline">
                    kedharsiddi37@gmail.com
                  </Typography>
                </a>
              </div>
              <div className="flex mb-10 gap-5">
                <TicketIcon className="h-6 w-6 text-white" />
                <Typography variant="h6" color="white" className="mb-2">
                  Kurnool, Andhra Pradesh
                </Typography>
              </div>
              <div className="flex items-center gap-5">
                <a href="https://www.linkedin.com/in/kedharnath-reddy-siddi-reddy-2524b124a/" target="_blank" rel="noopener noreferrer">
                  <IconButton variant="text" color="white">
                    <i className="fa-brands fa-linkedin text-lg" />
                  </IconButton>
                </a>
                <a href="https://www.instagram.com/kedharreddy_/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer">
                  <IconButton variant="text" color="white">
                    <i className="fa-brands fa-instagram text-lg" />
                  </IconButton>
                </a>
                <a href="https://github.com/KedharReddy3237" target="_blank" rel="noopener noreferrer">
                  <IconButton variant="text" color="white">
                    <i className="fa-brands fa-github text-lg" />
                  </IconButton>
                </a>
              </div>
            </div>
            <div className="w-full mt-8 md:mt-0 md:px-10 col-span-4 h-full p-5 dark:bg-gray-800">
              <form action="#">
                <div className="mb-8 grid gap-4 lg:grid-cols-2">
                  {/* @ts-ignore */}
                  <Input
                    color="gray"
                    size="lg"
                    variant="static"
                    label="First Name"
                    name="first-name"
                    placeholder="eg. John"
                    className="dark:text-white"
                    containerProps={{
                      className: "!min-w-full mb-3 md:mb-0",
                    }}
                  />
                  {/* @ts-ignore */}
                  <Input
                    color="gray"
                    size="lg"
                    variant="static"
                    label="Last Name"
                    name="last-name"
                    placeholder="eg. Doe"
                    className="dark:text-white"
                    containerProps={{
                      className: "!min-w-full",
                    }}
                  />
                </div>
                {/* @ts-ignore */}
                <Input
                  color="gray"
                  size="lg"
                  variant="static"
                  label="Email"
                  name="email"
                  placeholder="eg. john@mail.com"
                  className="dark:text-white"
                  containerProps={{
                    className: "!min-w-full mb-8",
                  }}
                />
                <Typography
                  variant="lead"
                  className="!text-blue-gray-500 dark:!text-gray-300 text-sm mb-2"
                >
                  What are you interested in?
                </Typography>
                <div className="-ml-3 mb-14 ">
                  {/* @ts-ignore */}
                  <Radio
                    color="gray"
                    name="type"
                    label="Full Stack Development"
                    defaultChecked
                    className="dark:text-white"
                  />
                  {/* @ts-ignore */}
                  <Radio color="gray" name="type" label="Java Development" className="dark:text-white" />
                  {/* @ts-ignore */}
                  <Radio color="gray" name="type" label="Project Collaboration" className="dark:text-white" />
                  {/* @ts-ignore */}
                  <Radio color="gray" name="type" label="Other" className="dark:text-white" />
                </div>
                {/* @ts-ignore */}
                <Textarea
                  color="gray"
                  size="lg"
                  variant="static"
                  label="Your Message"
                  name="message"
                  className="dark:text-white"
                  containerProps={{
                    className: "!min-w-full mb-8",
                  }}
                />
                <div className="w-full flex justify-end">
                  <Button className="w-full md:w-fit dark:bg-gray-700 dark:text-white hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors" color="gray" size="md">
                    Send message
                  </Button>
                </div>
              </form>
            </div>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}

export default ContactForm;
