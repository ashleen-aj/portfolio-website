import { motion } from "framer-motion"

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl font-bold text-center mb-12">
            About Me
          </h2>

          <div className="glass p-10 rounded-3xl">

            <p className="text-lg text-gray-300 leading-relaxed">
              I am a motivated student passionate
              about web development and modern
              technologies. I enjoy building
              user-friendly applications,
              solving real-world problems,
              and continuously improving my
              technical skills through projects
              and hands-on learning.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-10">

              <div>
                <h3 className="text-blue-400 text-xl mb-3">
                  Education
                </h3>

                <p className="text-gray-400">
                  Pursuing higher education with
                  a strong interest in software
                  development and technology.
                </p>
              </div>

              <div>
                <h3 className="text-blue-400 text-xl mb-3">
                  Career Goals
                </h3>

                <p className="text-gray-400">
                  Aspiring to become a skilled
                  Full Stack Developer and build
                  impactful digital products.
                </p>
              </div>

              <div>
                <h3 className="text-blue-400 text-xl mb-3">
                  Interests
                </h3>

                <p className="text-gray-400">
                  Web Development, UI/UX Design,
                  Open Source, JavaScript,
                  React and Modern Web Tools.
                </p>
              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  )
}

export default About