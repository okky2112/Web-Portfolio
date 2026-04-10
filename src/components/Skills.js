import { motion } from "framer-motion";
import React from "react";

const Skill = ({ name, x, y }) => {
  return (
    <motion.div
      className="flex items-center justify-center rounded-full font-semibold bg-dark text-light py-3 px-6 shadow-dark cursor-pointer absolute dark:text-dark dark:bg-light lg:py-2 lg:px-4 md:text-sm md:py-1.5 md:px-3 xs:bg-transparent xs:dark:bg-transparent xs:text-dark xs:dark:text-light xs:font-bold "
      whileHover={{ scale: 1.05 }}
      initial={{ x: 0, y: 0 }}
      whileInView={{ x: x, y: y, transition: { duration: 1.5 } }}
      viewport={{ once: true }}
    >
      {name}
    </motion.div>
  );
};

const Skills = () => {
  return (
    <>
      <h2 className="font-bold text-8xl mt-64 w-full text-center md:text-6xl md:mt-32 md:mb-16">
        Skills
      </h2>

      {/* ================= HARD SKILL ================= */}
      <div className="w-full h-screen relative flex items-center justify-center rounded-full bg-circularLight dark:bg-circularDark lg:h-[80vh] sm:h-[60vh] xs:h-[50vh]">
        <motion.div
          className="flex items-center justify-center rounded-full font-semibold bg-dark text-light p-8 shadow-dark cursor-pointer dark:text-dark dark:bg-light lg:p-6 md:p-4 xs:text-xs xs:p-2"
          whileHover={{ scale: 1.05 }}
        >
          Hard Skill
        </motion.div>

        <Skill name="Cypress" x="-20vw" y="2vw" />
        <Skill name="Selenium" x="-14vw" y="-8.5vw" />
        <Skill name="Javascript" x="20vw" y="6vw" />
        <Skill name="Python" x="0vw" y="12vw" />
        <Skill name="Appium" x="0vw" y="-16vw" />
        <Skill name="Postman" x="-20vw" y="-15vw" />
        <Skill name="JMeter" x="15vw" y="-8vw" />
        <Skill name="Katalon" x="15vw" y="-16vw" />
        <Skill name="ITM/AS400" x="30vw" y="-10vw" />
        <Skill name="RPG" x="-30vw" y="-5vw" />
        <Skill name="Jira Software" x="30vw" y="0vw" />
        <Skill name="K6" x="-15vw" y="15vw" />
        <Skill name="Robot Framework" x="20vw" y="15vw" />
      </div>

      {/* ================= SOFT SKILL ================= */}
      <div className="w-full h-screen relative flex items-center justify-center mt-32 rounded-full bg-circularLight dark:bg-circularDark lg:h-[80vh] sm:h-[60vh] xs:h-[50vh]">
        <motion.div
          className="flex items-center justify-center rounded-full font-semibold bg-dark text-light p-8 shadow-dark cursor-pointer dark:text-dark dark:bg-light lg:p-6 md:p-4 xs:text-xs xs:p-2"
          whileHover={{ scale: 1.05 }}
        >
          Soft Skill
        </motion.div>

        <Skill name="Communication" x="-20vw" y="2vw" />
        <Skill name="Teamwork" x="-14vw" y="-8.5vw" />
        <Skill name="Problem Solving" x="20vw" y="6vw" />
        <Skill name="Adaptability" x="0vw" y="12vw" />
        <Skill name="Critical Thinking" x="0vw" y="-20vw" />
        <Skill name="Time Management" x="-20vw" y="-15vw" />
        <Skill name="Attention to Detail" x="15vw" y="-8vw" />
        <Skill name="Curiosity" x="20vw" y="-16vw" />
      </div>
    </>
  );
};

export default Skills;
