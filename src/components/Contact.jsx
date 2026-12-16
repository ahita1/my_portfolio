import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { profileUrls } from "../constants";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const emailAddress = "ahitafani833@gmail.com";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    const { VITE_APP_EMAILJS_SERVICE_ID, VITE_APP_EMAILJS_TEMPLATE_ID, VITE_APP_EMAILJS_PUBLIC_KEY } = import.meta.env;
    const message = {
      from_name: form.name,
      from_email: form.email,
      to_name: "Ahunem Nigussie",
      to_email: emailAddress,
      message: form.message,
    };

    if (VITE_APP_EMAILJS_SERVICE_ID && VITE_APP_EMAILJS_TEMPLATE_ID && VITE_APP_EMAILJS_PUBLIC_KEY) {
      emailjs
        .send(VITE_APP_EMAILJS_SERVICE_ID, VITE_APP_EMAILJS_TEMPLATE_ID, message, VITE_APP_EMAILJS_PUBLIC_KEY)
        .then(() => {
          alert("Thank you. Ahunem will get back to you as soon as possible.");
          setForm({ name: "", email: "", message: "" });
        })
        .catch((error) => {
          console.error(error);
          alert("The message could not be sent. Please email Ahunem directly.");
        })
        .finally(() => setLoading(false));
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setLoading(false);
  };

  return (
    <div className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}>
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch with Ahunem</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <div className='mt-5 flex flex-wrap gap-x-5 gap-y-2'>
          <a href={`mailto:${emailAddress}`} className={styles.textLink}>Email</a>
          <a href={profileUrls.linkedIn} target='_blank' rel='noopener noreferrer' className={styles.textLink}>
            LinkedIn<span aria-hidden='true'>↗</span>
          </a>
          <a href={profileUrls.upwork} target='_blank' rel='noopener noreferrer' className={styles.textLink}>
            Hire me on Upwork<span aria-hidden='true'>↗</span>
          </a>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className='mt-8 flex flex-col gap-8'>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              required
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your email</span>
            <input
              type='email'
              name='email'
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              required
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Message</span>
            <textarea
              rows={7}
              name='message'
              value={form.message}
              onChange={handleChange}
              placeholder='What would you like to say?'
              required
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          <button
            type='submit'
            className='bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-white font-bold shadow-md shadow-primary'
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className='xl:flex-1 xl:h-auto md:h-[550px] h-[350px]'
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
