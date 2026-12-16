import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { profileUrls } from "../constants";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const emailAddress = "ahitafani833@gmail.com";
const initialForm = { name: "", email: "", message: "" };
const {
  VITE_APP_EMAILJS_SERVICE_ID: serviceId,
  VITE_APP_EMAILJS_TEMPLATE_ID: templateId,
  VITE_APP_EMAILJS_PUBLIC_KEY: publicKey,
} = import.meta.env;
const canSendDirectly = Boolean(serviceId && templateId && publicKey);

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }));
    setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    if (!canSendDirectly) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
      window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      await emailjs.send(serviceId, templateId, {
        name: form.name,
        email: form.email,
        message: form.message,
        time: new Date().toISOString(),
      }, publicKey);
      setForm(initialForm);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const sending = status === "sending";

  return (
    <div className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}>
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className='flex-[0.75] bg-black-100 p-8 rounded-2xl'
      >
        <p className={styles.sectionSubText}>Get in touch with Ahunem</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <div className='mt-5 flex flex-wrap gap-3'>
          <a href={`mailto:${emailAddress}`} className={styles.profileLink}>Email</a>
          <a href={profileUrls.linkedIn} target='_blank' rel='noopener noreferrer' className={styles.profileLink}>
            LinkedIn<span aria-hidden='true'>↗</span>
          </a>
          <a href={profileUrls.upwork} target='_blank' rel='noopener noreferrer' className={styles.profileLink}>
            Hire me on Upwork<span aria-hidden='true'>↗</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className='mt-8 flex flex-col gap-8'>
          <label className='flex flex-col'>
            <span className='text-white font-medium mb-4'>Your Name</span>
            <input
              type='text'
              name='name'
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              required
              readOnly={sending}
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
              readOnly={sending}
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
              readOnly={sending}
              className='bg-tertiary py-4 px-6 placeholder:text-secondary text-white rounded-lg outline-none border-none font-medium'
            />
          </label>

          <button
            type='submit'
            disabled={sending}
            className='bg-tertiary py-3 px-8 rounded-xl w-fit text-white font-bold shadow-md shadow-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 disabled:cursor-wait disabled:opacity-70'
          >
            {sending ? "Sending…" : canSendDirectly ? "Send message" : "Open email draft"}
          </button>
          <div role='status' className='text-sm text-secondary empty:hidden'>
            {status === "sent" && "Thanks. Your message was sent."}
            {status === "error" && (
              <>Your message couldn’t be sent. Try again or <a href={`mailto:${emailAddress}`} className='underline'>email me directly</a>.</>
            )}
          </div>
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
