import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation"; // npm install react-type-animation
import profilePic from "../assets/pic.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-[80vh] flex items-center px-6 pt-20 bg-slate-900"
    >
      <div className=" grid md:grid-cols-2 gap-12 items-center">
        {/* Left Column: Text + Buttons + Socials */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Udoy Kumar Pal
            </span>
          </h1>

          <h2 className="text-3xl md:text-3xl font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-6">
            <TypeAnimation
              sequence={[
                "Udoy Kumar Pal",
                2000,
                "Fronend Developer",
                2000,
                "React Enthusiast",
                2000,
                "Node.js & MongoDB",
                2000,
              ]}
              wrapper="span"
              cursor={true}
              repeat={Infinity}
            />
          </h2>

          <p className="text-gray-400 mb-8">
            Crafting modern and responsive web applications with clean code and
            beautiful UI.
          </p>

          <div className="flex gap-4 mb-6">
            {/* <a
              href="/Udoy_Kumar_CV.pdf"
              download
              className="btn bg-gradient-to-r from-cyan-500 to-blue-500 border-none hover:from-cyan-600 hover:to-blue-600 text-white flex items-center gap-2"
            >
              <FaDownload /> Download CV
            </a> */}
            <a
              href="#contact"
              className="btn btn-outline text-white hover:text-cyan-400 border-cyan-400"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-4">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <FaGithub className="text-2xl hover:text-cyan-400 transition-colors" />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              <FaLinkedin className="text-2xl hover:text-cyan-400 transition-colors" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Profile Picture */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center md:justify-end"
        >
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-400 hover:scale-105 transition-transform shadow-lg">
            <img
              src={profilePic}
              alt="John Doe"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
