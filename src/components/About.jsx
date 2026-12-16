import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { profileUrls, services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      className='w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card'
    >
      <div
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col'
      >
        <img
          src={icon}
          alt='web-development'
          className='w-16 h-16 object-contain'
        />

        <h3 className='text-white text-[20px] font-bold text-center'>
          {title}
        </h3>
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <div className='grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14'>
        <div>
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>About Me</p>
            <h2 className={styles.sectionHeadText}>About me.</h2>
          </motion.div>

          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className='mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]'
          >
            I'm a full-stack software and AI engineer with experience building healthcare, fintech, mobile, and cloud-hosted products. I work across React and Vue interfaces, Python APIs, PostgreSQL data systems, and Google Cloud deployments. My recent work includes medical imaging AI integrations, hospital API infrastructure, and internal tools. I earned a BSc in Software Engineering from Debre Markos University, graduating with a 3.82 / 4.00 GPA.
          </motion.p>

          <div className='mt-5 flex flex-wrap gap-3'>
            <a href={profileUrls.linkedIn} target='_blank' rel='noopener noreferrer' className={styles.profileLink}>
              LinkedIn<span aria-hidden='true'>↗</span>
            </a>
            <a href={profileUrls.gitHub} target='_blank' rel='noopener noreferrer' className={styles.profileLink}>
              GitHub<span aria-hidden='true'>↗</span>
            </a>
            <a href={profileUrls.upwork} target='_blank' rel='noopener noreferrer' className={styles.profileLink}>
              Upwork<span aria-hidden='true'>↗</span>
            </a>
          </div>
        </div>

        <img
          src='/ahunem-portrait-cutout.png'
          alt='Ahunem Nigussie smiling'
          width={640}
          height={800}
          loading='lazy'
          decoding='async'
          className='mx-auto h-auto w-full max-w-[220px] [mask-image:linear-gradient(to_bottom,#000_86%,transparent)] lg:max-w-none'
        />
      </div>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>

      <div className='mt-14 grid md:grid-cols-2 gap-8 max-w-4xl'>
        <div>
          <h3 className='text-white text-xl font-bold'>Education</h3>
          <p className='mt-3 text-secondary leading-7'>BSc, Software Engineering<br />Debre Markos University · July 2024<br />Cumulative GPA: 3.82 / 4.00</p>
        </div>
        <div>
          <h3 className='text-white text-xl font-bold'>Recognition</h3>
          <p className='mt-3 text-secondary leading-7'>ICPC certified competitor · Software Engineering Student Ambassador · Upwork Front-End Development certification</p>
        </div>
        <div>
          <h3 className='text-white text-xl font-bold'>Languages</h3>
          <p className='mt-3 text-secondary leading-7'>English · Professional working proficiency<br />Amharic and Oromiffa · Native / fluent</p>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
