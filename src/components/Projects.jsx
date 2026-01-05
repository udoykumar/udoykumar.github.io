import { motion } from "framer-motion";
import { Link } from "react-router";

const Projects = () => {
  const projects = [
    {
      image: "https://ik.imagekit.io/2y9ou0dfzs/Screenshot_17.png",
      title: "Green nest indoor plant care",
      description:
        "This is a short description of Project One. It showcases awesome features.",
      tech: ["React", "Tailwind CSS", "DaisyUI"],
      live: "https://green-nest-indoor-plant-care.web.app/",
    },
    {
      image: "https://ik.imagekit.io/2y9ou0dfzs/food-share.png",
      title: "Plant Share Project",
      description:
        "This is a short description of Project Two. It is a modern web app.",
      tech: ["React js", "DaisyUI", "MongoDB"],
      live: "https://plate-share-website.netlify.app/",
    },
    {
      image: "https://ik.imagekit.io/2y9ou0dfzs/Screenshot_17.png",
      title: "Green nest indoor plant care",
      description:
        "This is a short description of Project One. It showcases awesome features.",
      tech: ["React", "Tailwind CSS", "DaisyUI"],
      live: "https://green-nest-indoor-plant-care.web.app/",
    },
    {
      image: "https://ik.imagekit.io/2y9ou0dfzs/food-share.png",
      title: "Plant Share Project",
      description:
        "This is a short description of Project Two. It is a modern web app.",
      tech: ["React js", "DaisyUI", "MongoDB"],
      live: "https://plate-share-website.netlify.app/",
    },
    {
      image: "https://ik.imagekit.io/2y9ou0dfzs/Screenshot_17.png",
      title: "Green nest indoor plant care",
      description:
        "This is a short description of Project One. It showcases awesome features.",
      tech: ["React", "Tailwind CSS", "DaisyUI"],
      live: "https://green-nest-indoor-plant-care.web.app/",
    },
    {
      image: "https://ik.imagekit.io/2y9ou0dfzs/food-share.png",
      title: "Plant Share Project",
      description:
        "This is a short description of Project Two. It is a modern web app.",
      tech: ["React js", "DaisyUI", "MongoDB"],
      live: "https://plate-share-website.netlify.app/",
    },
  ];
  return (
    <section id="projects" className="py-20 px-6 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mb-4" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of the projects I have worked on using modern
            technologies.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700 hover:border-cyan-500/50 transition-all"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="badge badge-primary text-white bg-gradient-to-r from-cyan-500 to-blue-500 border-none"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  to={project.live}
                  className="btn btn-accent mt-5"
                  target="blank"
                >
                  Live Link
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;
