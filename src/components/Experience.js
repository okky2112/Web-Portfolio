import React, { useRef } from "react";

import { motion, useScroll } from "framer-motion";
import LiIcon from "./LiIcon";
const Details = ({ position, company, companyLink, time, address, work }) => {
  const ref = useRef(null);

  return (
    <li
      ref={ref}
      className="my-8 first:mt-0 last:mb-0 w-[60%] mx-auto flex flex-col items-center justify-between md:w-[80%]"
    >
      <LiIcon reference={ref} />
      <motion.div
        initial={{
          y: 50,
        }}
        whileInView={{ y: 0 }}
        transition={{ duration: 0.5, type: "spring" }}
      >
        <h3 className="capitalize font-bold text-2xl sm:text-xl xs:text-lg">
          {position}&nbsp;
          <a
            href={companyLink}
            target="_blank"
            className="text-primary  dark:text-primaryDark capitalize"
          >
            @{company}
          </a>
        </h3>
        <span className="capitalize font-medium text-dark/75 dark:text-light/75 xs:text-sm">
          {time} | {address}
        </span>

        <p className="font-medium w-full md:text-sm whitespace-pre-line">
          {work}
        </p>
      </motion.div>
    </li>
  );
};
const Experience = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });
  return (
    <div className="my-64 md:my-32">
      <h2 className="font-bold text-8xl mb-32 w-full text-center  md:text-6xl xs:text-4xl md:mb-16">
        Experience
      </h2>

      <motion.div
        ref={ref}
        className="w-[75%] mx-auto relative lg:w-[90%] md:w-full"
      >
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-9 top-0 w-[4px] h-full bg-dark origin-top  dark:bg-light md:w-[2px] md:left-[30px] xs:left-[20px]"
        />
        <ul className=" w-full flex flex-col items-start justify-between ml-4 xs:ml-2">
          <Details
            position="IT Quality Assurance"
            company="PT Mitra Integrasi Informatika"
            companyLink="www.mii.co.id"
            time="April 2024 - June 2026"
            address="APL Tower Lantai 37 APL Jl. Letjen S. Parman Kav. 28 Jakarta 11470"
            work={`● Client assignment: PT Jalin Pembayaran Nusantara
            ● Internal project:
            - Executed manual testing, create test case and bug report
            - Participated as a co-trainer in internal QA training programs`}
          />

          <Details
            position="IT Quality Assurance"
            company="PT Jalin Pembayaran Nusantara"
            companyLink="https://jalin.co.id"
            time="April 2024 - October 2025"
            address="Jl. Mega Kuningan Barat Blok Kav.E4.3 No.1-2, RT.5/RW.2, East Kuningan, Setiabudi, South Jakarta City, Jakarta 12950"
            work={`● Performed switching product testing across various banking channels, including ATM, Teller, EDC, Internet Banking, Mobile Banking, Kiosk, and Cardless Cash Withdrawal (CCW).
            ● Testing using AS400, Postman, JIRA, OneBridge Simulator, Simplycity Simulator, Finsim Simulator, Graylog, DBeaver.
            ● Efficiently developed and executed test plans and test cases under strict deadlines.
            ● Collaborate with internal teams and banking clients to gather requirements, clarify issues, and deliver high quality system solutions.
            ● To find a middle ground when arguing with clients to reach a mutual agreement.
            ● Documented and reported bugs to ensure efficient tracking and resolution.`}
          />

          <Details
            position="Software Quality Assurance Engineer"
            company="PT Telkom Indonesia"
            companyLink="https://www.telkom.co.id"
            time="September 2023 - February 2024"
            address="Jl. Gn. Sahari No.53 1, RT.1/RW.1, Gn. Sahari Sel., Kec. Kemayoran, Kota Jakarta Pusat, Daerah Khusus Ibukota Jakarta"
            work={`● Review and analysis on the product requirement document to make test plan.
            ● Conduct impact analysis to understand risks and how to mitigate them.
            ● Conduct post-release/ post-implementation testing.
            ● Contribute to the manual and automation coverage of the product in multiple layers including
            unit test, integration and end to end.
            ● Report bugs and errors to development teams and help troubleshoot issues.
            ● Work with cross-functional teams to ensure quality throughout the software development
            lifecycle
            ● Create test cases, execute them then perform smoke, sanity and regression testing on API and UI.
            ● Performance testing with the types of smoke testing, load testing, stress testing, and spike testing
            and making reports in docs to document performance testing results.
            ● Performing security testing.`}
          />

          <Details
            position="Project-Based Virtual Intern: Software Quality Assurance Evermos x Rakamin Academy"
            company="PT Evermos"
            companyLink="https://www.evermos.com"
            time="November 2023 - December 2023"
            address="Jl. Ir. H. Juanda No.95, Lb. Siliwangi, Kecamatan Coblong, Kota Bandung"
            work={`● Contributed significantly to the software quality assurance process during a project-based virtual
            internship.
            ● Conducted performance and load testing on create and update API using the k6 tool.
            ● Analyzed test results comprehensively, evaluating API performance and reliability.
            ● Documented test results and made recommendations for improvements.`}
          />

          <Details
            position="Asistant Division Modul PBO & Struktur Data dan OSK"
            company="Gunadarma University"
            companyLink="https://www.gunadarma.ac.id"
            time="May 2021 - December 2023"
            address="Kampus H Universitas Gunadarma berlokasi di Jl. Akses Kelapa Dua, Kelapa Dua, Cimanggis, Depok, Jawa Barat"
            work={`● Contributed to the development and quality testing of modules, questions, and programs using Python and Assembly programming languages to improve learning materials and enhance student understanding
            ● Created demonstration videos based on provided modules to support students in understanding practical concepts through visual learning
            ● Monitored and actively participated in iLab practicum discussion forums to assist students in resolving questions and technical issues.`}
          />

          <Details
            position="Project-Based Virtual Intern: Quality Assurance Engineer Jubelio x Rakamin Academy"
            company="PT Jubelio"
            companyLink="https://www.jubelio.com"
            time="September 2023 - September 2023"
            address="Sampoerna Strategic Square North Tower Lt. 16, Jl. Jend. Sudirman Kav 45-46, Karet Semanggi, Kota Administrasi Jakarta Selatan"
            work={`● Contributed significantly to the quality assurance engineer process during a project-based virtual internship.
            ● Create test cases using confluence.
            ● Manual UI testing.
            ● Manual API testing using postman.
            ● Automation UI testing using selenium.`}
          />
        </ul>
      </motion.div>
    </div>
  );
};

export default Experience;
