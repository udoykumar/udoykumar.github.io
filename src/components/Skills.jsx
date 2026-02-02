import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiTailwindcss, SiExpress, SiMongodb } from "react-icons/si";
const frontend = [
  { icon: <FaHtml5 />, name: "HTML" },
  { icon: <FaCss3Alt />, name: "CSS" },
  { icon: <FaJsSquare />, name: "JavaScript" },
  { icon: <FaReact />, name: "React" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
];

const backend = [
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-10 ">
      <h2 className="text-center text-2xl md:text-3xl font-bold mb-10 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Skills
        <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-2" />
      </h2>
      <div>
        <h2 className="text-3xl font-bold my-5 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Fronend
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-6">
          {frontend.map((skill, i) => (
            <div
              key={i}
              className="card bg-slate-900 border-2 border-white shadow hover:shadow-lg transition"
            >
              <div className="card-body items-center text-center text-3xl text-white rounded-2xl">
                {skill.icon}
                <p className="mt-2 text-lg">{skill.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold my-5  bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Backend
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
          {backend.map((skill, i) => (
            <div
              key={i}
              className="card bg-slate-900  shadow hover:shadow-lg transition"
            >
              <div className="card-body items-center text-center text-3xl text-white border-2 border-white rounded-2xl">
                {skill.icon}
                <p className="mt-2 text-lg">{skill.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Skills;
