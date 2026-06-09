import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa"

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6"
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-400 text-lg mb-2">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            ASHLEEN AJ
          </h1>

          <TypeAnimation
            sequence={[
              "Aspiring data science Student",
              2000,
              "Web Developer",
              2000,
              "Tech Enthusiast",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
            className="text-2xl md:text-3xl gradient-text font-semibold"
          />

          <p className="text-gray-300 mt-6 leading-relaxed max-w-xl">
            Passionate about building modern web
            applications and creating user-friendly
            digital experiences. Constantly learning
            new technologies and solving real-world
            problems through development.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black transition"
            >
              Contact Me
            </a>

          </div>

          <div className="flex gap-6 mt-8 text-2xl">

            <a
              href="https://github.com/ashleenaj"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="px-8 py-3 bg-cyan-600 rounded-lg font-semibold transition" />
              view projects
            </a>

            <a
              href="https://linkedin.com/in/ashleenaj/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="px-8 py-3 bg-cyan-600 rounded-lg font-semibold transition" />
              view profile
            </a>

            <a href="mailto:ashleenarimboor@gmail.com">
              <FaEnvelope className="px-8 py-3 bg-cyan-600 rounded-lg font-semibold transition" />
              contact me
            </a>

          </div>
        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="glass p-4 rounded-full">

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNivHq3t6Z9lxk5nu9H6HJCmztrdLjMz-7nQ&s=10"
              alt="Profile"
              className="w-80 h-80 rounded-full object-cover"
            />

          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Hero