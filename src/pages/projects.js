import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import ProjectFeature1 from "../../public/images/projects/logo bhinneka.jpg";
import ProjectFeature2 from "../../public/images/projects/logo bhinneka.jpg";
import ProjectFeature3 from "../../public/images/projects/jago qa institute.jpg";
import ProjectFeature4 from "../../public/images/projects/logo evermos.jpg";
import ProjectFeature5 from "../../public/images/projects/logo jubelio.jpg";
import ProjectFeature6 from "../../public/images/projects/jago qa institute.jpg";
import ProjectFeature7 from "../../public/images/projects/jago qa institute.jpg";
import ProjectFeature8 from "../../public/images/projects/logo telkom.jpg";
import ProjectFeature9 from "../../public/images/projects/logo telkom.jpg";
import { motion } from "framer-motion";
import TransitionEffect from "@/components/TransitionEffect";

const FramerImage = motion(Image);

const FeaturedProject = ({ type, title, summary, img, link }) => {
  return (
    <article className="w-full flex items-center justify-between rounded-3xl border border-solid border-dark bg-light shadow-2xl p-12 relative dark:bg-dark dark:border-light lg:flex-col lg:p-8 xs:rounded-2xl xs:rounded-br-3xl xs:p-4">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark rounded-br-3xl dark:bg-light xs:-right-2 sm:h-[102%] xs:w-full xs:rounded[1.5rem]" />
      <Link
        href={link}
        target="_blank"
        className="w-1/2 cursor-pointer overflow-hidden rounded-lg lg:w-full"
      >
        <FramerImage
          src={img}
          alt="title"
          width={500}
          height={300}
          className="w-[80%] h-auto mx-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        />
      </Link>

      <div className="w-1/2 flex flex-col items-start justify-between pl-6 lg:w-full lg:pl-0 lg:pt-6">
        <span className="text-primary dark:text-primaryDark font-medium text-xl">
          {type}
        </span>
        <Link
          href={link}
          target="_blank"
          className="hover:underline underline-offset-2"
        >
          <h2 className="my-2 w-full text-left text-4xl font-bold dark:text-light sm:text-sm">
            {title}
          </h2>
        </Link>

        <p className="my-2 font-medium text-dark dark:text-light sm:text-sm">
          {summary}
        </p>

        <div className="mt-2 flex items-center">
          <Link
            href={link}
            target="_blank"
            className="ml-4 rounded-lg bg-dark text-light p-2 px-6 text-lg font-semibold dark:bg-light dark:text-dark sm:px-4 sm:text-base"
          >
            Visit Project
          </Link>
        </div>
      </div>
    </article>
  );
};

const Project = ({ type, title, img, link }) => {
  return (
    <article className="w-full flex flex-col items-center justify-center rounded-2xl border border-solid border-dark bg-light p-6 relative dark:bg-dark dark:border-light xs:p-4">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark rounded-br-3xl dark:bg-light md:-right-2 md:w-[101%] xs:h-[102%] xs:rounded-[1.5rem] " />
      <Link
        href={link}
        target="_blank"
        className="w-full cursor-pointer overflow-hidden rounded-lg"
      >
        <FramerImage
          src={img}
          alt="title"
          width={500}
          height={300}
          className="w-[80%] h-auto mx-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        />
      </Link>

      <div className="w-full flex flex-col items-start justify-between mt-4">
        <span className="text-primary dark:text-primaryDark font-medium text-xl lg:text-lg md:text-base">
          {type}
        </span>
        <Link
          href={link}
          target="_blank"
          className="hover:underline underline-offset-2"
        >
          <h2 className="my-2 w-full text-left text-3xl font-bold lg:text-2xl">
            {title}
          </h2>
        </Link>

        <div className="w-full mt-2 flex items-center justify-between">
          <Link
            href={link}
            target="_blank"
            className="text-lg font-semibold underline md:text-base"
          >
            Visit
          </Link>
        </div>
      </div>
    </article>
  );
};

const projects = () => {
  return (
    <>
      <Head>
        <title>Muhammad Okky Irawan | Project Page </title>
        <meta name="description" content="any description" />
      </Head>
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text=" Portfolio"
            classname="mb-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl "
          />

          <div className="grid grid-cols-12 gap-24 gap-y-32 xl:gap-x-16 lg:gap-x-8 md:gap-y-24 sm:gap-x-0 2xl:mx-16 md:mx-0">
            <div className="col-span-12">
              <FeaturedProject
                title=" Test Case & Bug Report Website E-Commerce Bhinneka - Bhinneka"
                summary="This project presents test cases and bug reports derived from manual testing on the Bhinneka e-commerce website. It covers 9 key features, focusing on identifying functional issues and ensuring system quality through structured test scenarios and detailed issue documentation."
                img={ProjectFeature1}
                link="https://github.com/okky2112/Test-Case-Bug-Report-Website-E-Commerce-Bhinneka"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Project Automation Testing Website E-Commerce Bhinneka With Cypress - Bhinneka"
                summary="This project focuses on end-to-end automation testing of the Bhinneka e-commerce website using Cypress. It covers multiple core features such as user authentication, product browsing, cart functionality, and checkout process. The goal is to ensure system reliability, improve testing efficiency, and detect bugs early through automated test scenarios."
                img={ProjectFeature2}
                link="https://github.com/okky2112/cypress"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Test Case Dashboard Project Intern QA DDB Telkom Smartcity - Telkom"
                summary="This project contains test case documentation created during my internship as a QA at DDB Telkom Smartcity. It focuses on dashboard feature testing, covering various scenarios such as functional testing, validation, and user flow to ensure system reliability and performance. The test cases are designed to identify bugs, improve quality, and support the development process through structured and comprehensive testing."
                img={ProjectFeature8}
                link="https://github.com/okky2112/Test-Case-Dashboard-Project-Intern-QA-DDB-Telkom-Smartcity"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Performance Testing Web Sumbar V1 Intern QA DDB Telkom Smartcity - Telkom"
                summary="This project focuses on performance testing conducted during my internship as a QA at DDB Telkom Smartcity. The testing was performed on the Web Sumbar V1 application to evaluate system performance, stability, and responsiveness under various load conditions. It includes analyzing response time, throughput, and potential bottlenecks to ensure the application can handle user traffic efficiently and maintain optimal performance."
                img={ProjectFeature9}
                link="https://github.com/okky2112/Performance-Testing-Web-Sumbar-V1-Intern-QA-DDB-Telkom-Smartcity"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Test Case API & UI - Jago QA Institute"
                summary="This project presents API and UI test cases developed for the Jago QA Institute platform. It focuses on validating both frontend and backend functionalities to ensure system reliability, data accuracy, and seamless user experience through structured testing scenarios."
                img={ProjectFeature3}
                link="https://github.com/okky2112/Test-Case-API-UI-Jago-QA-Institute/blob/main/Test%20Case%20API%20%26%20UI%20Jago%20QA.xlsx"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Automation Testing API Selenium JavaScript Mocha Chai - Jago QA Institute"
                summary="This project focuses on API and UI automation testing using Selenium with JavaScript, Mocha, and Chai. It aims to ensure application functionality and reliability through automated test scripts, improving testing efficiency and accuracy.."
                img={ProjectFeature6}
                link="https://github.com/okky2112/Automation-Testing-API-Selenium-JavaScript-Mocha-chai-Jago-QA-Institute"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Automation Testing UI Selenium Python - Jago QA Institute"
                summary="This project focuses on UI automation testing using Selenium with Python. It aims to validate website functionality and improve testing efficiency through automated test execution."
                img={ProjectFeature7}
                link="https://github.com/okky2112/Automation-Testing-Selenium-Python-Jago-QA-Institute"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Performance Test With K6 - Evermos"
                summary="This project focuses on performance testing of the Evermos platform using K6. It includes the creation of load testing scenarios to simulate multiple users accessing the system simultaneously. The objective is to evaluate system performance, identify bottlenecks, and ensure the application can handle high traffic efficiently while maintaining stability and responsiveness."
                img={ProjectFeature4}
                link="https://github.com/okky2112/Perfomance-Test-With-K6-Evermos"
                type="Website Testing"
              />
            </div>

            <div className="col-span-12">
              <FeaturedProject
                title="Test Case UI & API Final Project Jubelio"
                summary="This project presents comprehensive UI and API test cases developed for the Jubelio platform as a final project. It focuses on validating both frontend and backend functionalities, ensuring data accuracy, system reliability, and a seamless user experience through well-structured test scenarios."
                img={ProjectFeature5}
                link="https://github.com/okky2112/Test-Case-UI-API-Final-Project-Jubelio"
                type="Website Testing"
              />
            </div>

            {/* <div className="col-span-6 sm:col-span-12">
              <Project
                title=" Crypto Screener Application"
                img={ProjectFeature1}
                link="/"
                type="Feature Project"
                linkedin="/"
              />
            </div> */}

            {/* <div className="col-span-6 sm:col-span-12">
              <Project
                title=" Crypto Screener Application"
                img={ProjectFeature1}
                link="/"
                type="Feature Project"
                linkedin="/"
              />
            </div> */}
          </div>
        </Layout>
      </main>
    </>
  );
};

export default projects;
