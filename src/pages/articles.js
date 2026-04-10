import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import article1 from "../../public/images/articles/installing-cypress.jpg";
import article2 from "../../public/images/articles/pengenalan test plan.jpg";
import article3 from "../../public/images/articles/pengenalan bug report.jpg";
import article4 from "../../public/images/articles/personal branding.jpg";
import { motion, useMotionValue } from "framer-motion";
import TransitionEffect from "@/components/TransitionEffect";

const FramerImage = motion(Image);

const MovingImg = ({ title, img, link }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const imgRef = useRef(null);

  function handleMouse(event) {
    imgRef.current.style.display = "inline-block";
    x.set(event.pageX);
    y.set(-10);
  }

  function handleMouseLeave(event) {
    imgRef.current.style.display = "none";
    x.set(0);
    y.set(0);
  }

  return (
    <Link
      href={link}
      target="_blank"
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
    >
      <h2 className="capitalize text-xl font-semibold hover:underline">
        {title}
      </h2>
      <FramerImage
        src={img}
        alt={title}
        style={{ x: x, y: y }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 0.2 } }}
        ref={imgRef}
        className=" z-10 w-96 h-auto hidden absolute rounded-lg md:!hidden"
      />
    </Link>
  );
};

const Article = ({ img, title, date, link }) => {
  return (
    <motion.li
      initial={{ y: 200 }}
      whileInView={{ y: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      viewport={{ once: true }}
      className="relative w-full p-4 py-6 my-4 rounded-xl flex items-center justify-between bg-light text-dark first:mt-0 border border-solid border-dark border-r-4 border-b-4 dark:bg-dark dark:border-light dark:text-light sm:flex-col "
    >
      <MovingImg title={title} img={img} link={link} />

      <span className="text-primary dark:text-primaryDark font-semibold pl-4 sm:self-start sm:pl-0 xs:text-sm">
        {date}
      </span>
    </motion.li>
  );
};

const FeatureArticle = ({ img, title, time, summary, link }) => {
  return (
    <li className="col-span-1 w-full p-4 bg-light border border-solid border-dark rounded-2xl relative dark:bg-dark dark:border-light">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2.5rem] bg-dark rounded-br-3xl " />
      <Link
        href={link}
        target="_blank"
        className="w-full inline-block cursor-pointer overflow-hidden rounded-lg"
      >
        <FramerImage
          src={img}
          alt={title}
          className="w-full h-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          priority
          sizes="(max-width: 768px) 100vw,(max-width: 1200px) 50vw, 50vw"
        />
      </Link>

      <Link href={link} target="_blank">
        <h2 className="capitalize text-2xl font-bold my-2 mt-4 hover:underline underline-offset-2 xs:text-lg ">
          {title}
        </h2>
      </Link>

      <p className="text-sm mb-2">{summary}</p>
      <span className="text-primary dark:text-primaryDark font-semibold">
        {time}
      </span>
    </li>
  );
};

const articles = () => {
  return (
    <>
      <Head>
        <title>Muhammad Okky Irawan | Articles</title>
        <meta name="description" content="any description" />
      </Head>
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center overflow-hidden dark:text-light ">
        <Layout className="pt-16 ">
          <AnimatedText
            text="Articles "
            classname="mb-16 2xl:mx-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl"
          />

          <ul className="grid grid-cols-2 gap-16 md:grid-cols-1 md:gap-y-16 2xl:mx-16 md:mx-0">
            <FeatureArticle
              title="How To Installasi Cypress?"
              summary="learn how to install Cypress for end-to-end automation testing."
              time="9 min read"
              img={article1}
              link="https://rod-news.blogspot.com/2023/08/how-to-instalasi-cypress.html"
            />
            <FeatureArticle
              title="Pengenalan Test Plan"
              summary="Presentasi ini membahas pengenalan Test Plan dalam proses software testing, meliputi tujuan, ruang lingkup, strategi, serta komponen utama yang harus disusun. Materi ini menjelaskan bagaimana Test Plan membantu mengatur proses pengujian agar lebih terstruktur, efektif, dan terarah, sehingga dapat meningkatkan kualitas perangkat lunak serta meminimalkan risiko selama proses pengembangan."
              time="9 min read"
              img={article2}
              link="https://www.slideshare.net/slideshow/ppt-pengenalan-test-plan-software-quality-assurance-pptx/286852330"
            />
            <FeatureArticle
              title="Pengenalan Bug Report"
              summary="Presentasi ini membahas pengenalan Bug Report dalam proses pengujian perangkat lunak, meliputi pengertian, tujuan, serta komponen utama yang harus ada dalam sebuah laporan bug. Materi ini juga menjelaskan cara mendokumentasikan bug secara jelas dan sistematis agar mudah dipahami oleh tim pengembang, sehingga proses perbaikan dapat dilakukan dengan lebih efektif dan efisien."
              time="9 min read"
              img={article3}
              link="https://www.slideshare.net/slideshow/ppt-pengenalan-bug-report-software-quality-assurance-pptx/286854942"
            />
            <FeatureArticle
              title="Personal Branding"
              summary="This article discusses the importance of personal branding for Software Quality Assurance (QA) professionals, highlighting how to build a strong professional identity through skills, experience, and online presence. It covers key aspects such as showcasing testing expertise, sharing knowledge, and maintaining a consistent professional image to enhance career opportunities and credibility in the tech industry."
              time="9 min read"
              img={article4}
              link="https://www.slideshare.net/slideshow/personal-branding-software-quality-assurance-pdf/286855443"
            />
          </ul>

          {/* <h2 className="font-bold text-4xl w-full text-center my-16 mt-32">
            All Articles
          </h2>

          <ul className="2xl:mx-16 md:mx-0">
            <Article
              title="Form Validation In Reactjs: Build A Reusable Custom Hook For Inputs And Error Handling"
              img={article3}
              date="Juny 22, 2023"
              link="/"
            />
            <Article
              title="Form Validation In Reactjs: Build A Reusable Custom Hook For Inputs And Error Handling"
              img={article3}
              date="Juny 22, 2023"
              link="/"
            />
            <Article
              title="Form Validation In Reactjs: Build A Reusable Custom Hook For Inputs And Error Handling"
              img={article3}
              date="Juny 22, 2023"
              link="/"
            />
            <Article
              title="Form Validation In Reactjs: Build A Reusable Custom Hook For Inputs And Error Handling"
              img={article3}
              date="Juny 22, 2023"
              link="/"
            />
          </ul> */}
        </Layout>
      </main>
    </>
  );
};

export default articles;
