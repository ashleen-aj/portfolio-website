import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="glass rounded-3xl overflow-hidden"
    >
      {/* Project Image */}

      <div className="h-52 bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center">
        <h3 className="text-2xl font-bold">
          {project.title}
        </h3>
      </div>

      {/* Content */}

      <div className="p-6">

        <h3 className="text-2xl font-bold mb-3">
          {project.title}
        </h3>

        <p className="text-gray-300 mb-5">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">

          {project.tech.map((tech) => (
            <span
              key={tech}
              className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm"
            >
              {tech}
            </span>
          ))}

        </div>

        <div className="flex gap-4">

          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-blue-500 px-4 py-2 rounded-xl hover:bg-blue-600 transition"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 border border-white px-4 py-2 rounded-xl hover:bg-white hover:text-black transition"
          >
            <FaExternalLinkAlt />
            Demo
          </a>

        </div>

      </div>
    </motion.div>
  )
}

export default ProjectCard