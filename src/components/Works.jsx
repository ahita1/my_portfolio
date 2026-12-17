import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  id,
  name,
  description,
  tags,
  image,
  imageAlt,
  imageFit = "cover",
  screenshots,
  source_code_link,
  visual,
  website,
  websiteLabel = `Visit ${name}`,
  demoUrl,
}) => {
  return (
    <motion.article id={id} className='scroll-mt-28' variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className='bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full'
      >
        <div className='relative w-full h-[230px] overflow-hidden rounded-2xl'>
          {image ? (
            <img
              src={image}
              alt={imageAlt ?? `${name} project preview`}
              loading='lazy'
              className={`w-full h-full ${imageFit === "contain" ? "bg-primary object-contain" : "object-cover"}`}
            />
          ) : screenshots ? (
            <div className='flex h-full'>
              {screenshots.map(({ src, alt }) => (
                <img
                  key={src}
                  src={src}
                  alt={alt}
                  loading='lazy'
                  width='300'
                  height='650'
                  className='h-full min-w-0 flex-1 object-cover'
                />
              ))}
            </div>
          ) : (
            <div className='w-full h-full bg-gradient-to-br from-[#211e35] via-[#151030] to-[#0b1025] flex flex-col justify-end p-6'>
              <div className='absolute top-8 right-8 w-24 h-24 rounded-full border border-[#915EFF]/30' />
              <div className='absolute top-12 right-12 w-16 h-16 rounded-full border border-[#00cea8]/30' />
              <span className='text-[#00cea8] uppercase tracking-[0.22em] text-xs'>{visual}</span>
              <span className='text-white text-2xl font-bold mt-2'>{name}</span>
            </div>
          )}

          {source_code_link && <div className='absolute inset-0 flex justify-end m-3 card-img_hover'>
            <div
              onClick={() => window.open(source_code_link, "_blank", "noopener,noreferrer")}
              role='link'
              tabIndex={0}
              onKeyDown={(event) => event.key === "Enter" && window.open(source_code_link, "_blank", "noopener,noreferrer")}
              className='black-gradient w-10 h-10 rounded-full flex justify-center items-center cursor-pointer'
            >
              <img
                src={github}
                alt='source code'
                className='w-1/2 h-1/2 object-contain'
              />
            </div>
          </div>}
        </div>

        <div className='mt-5'>
          <h3 className='text-white font-bold text-[24px]'>{name}</h3>
          <p className='mt-2 text-secondary text-[14px]'>{description}</p>
        </div>

        <div className='mt-4 flex flex-wrap gap-2'>
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>

        {(website || demoUrl) && (
          <div className='mt-4 flex flex-wrap gap-x-5 gap-y-2'>
            {website && (
              <a href={website} target='_blank' rel='noopener noreferrer' className={styles.textLink}>
                {websiteLabel}<span aria-hidden='true'>↗</span>
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Watch ${name} demo`}
                className={styles.textLink}
              >
                Watch demo<span aria-hidden='true'>↗</span>
              </a>
            )}
          </div>
        )}
      </Tilt>
    </motion.article>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <h2 className={styles.sectionHeadText}>Selected Work</h2>
      </motion.div>

      <div className='w-full flex'>
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className='mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]'
        >
          Mobile and web projects across construction, healthcare, real estate, fintech, travel, and education.
        </motion.p>
      </div>

      <div className='mt-10 flex flex-wrap gap-7'>
        {projects.map((project, index) => (
          <ProjectCard key={project.name} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
