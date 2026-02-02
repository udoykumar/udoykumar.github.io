import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaBriefcase,
  FaUser,
  FaChevronDown,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const skills = [
  { name: "React.js", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "Tailwind CSS", level: 90 },
  { name: "Node.js", level: 70 },
  { name: "MongoDB", level: 90 },
  { name: "Express", level: 70 },
];

const About = () => {
  return (
    <section
      id="about"
      className=" flex items-center justify-center px-6 py-20"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="max-w-4xl w-full"
      >
        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold mb-5 text-center flex flex-col items-center justify-center gap-3 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          ABOUT ME
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto  mt-2" />
        </h2>

        {/* Card (DaisyUI style) */}
        <div className="card  shadow-xl border border-purple-500/20 backdrop-blur-sm">
          <div className="card-body text-gray-500 space-y-4">
            <h3 className="text-2xl font-semibold ">Hello! 👋</h3>

            <p className="text-xl ">
              I am highly motivated to work in Web Development specially React
              js, Javascript, Tailwind css, Node js, Express, MongoDB programing
              languages.
            </p>

            {/* Skills */}
            <div className="pt-2">
              <h4 className="text-xl font-semibold mb-6 ">Skills</h4>

              <div className="space-y-4">
                {skills.map((skill, idx) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2 text-sm">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>

                    <div className="h-2  rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1, duration: 0.6 }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
