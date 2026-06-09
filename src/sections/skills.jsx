import { motion } from "framer-motion"
import SkillCard from "../components/skillcard"

function Skills() {

  const frontend = [
    { skill: "HTML", percentage: 95 },
    { skill: "CSS", percentage: 90 },
    { skill: "JavaScript", percentage: 85 },
    { skill: "React", percentage: 80 },
    { skill: "Python", percentage: 80 },
    { skill: "DBMS", percentage: 75 },
    { skill: "C", percentage: 80 },
  ]

  const tools = [
    { skill: "GitHub", percentage: 90 },
    { skill: "VS Code", percentage: 95 },
  ]

  const other = [
    { skill: "problem Analyser", percentage: 90 },
    { skill: "Problem Solving", percentage: 85 },
    { skill: "real world impact", percentage: 90 },
  ]

  return (
    <section
      id="skills"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Skills
        </motion.h2>

        {/* Frontend */}

        <div className="mb-16">

          <h3 className="text-2xl text-blue-400 mb-6">
            Frontend
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {frontend.map((item) => (
              <SkillCard
                key={item.skill}
                skill={item.skill}
                percentage={item.percentage}
              />
            ))}
          </div>

        </div>

        {/* Tools */}

        <div className="mb-16">

          <h3 className="text-2xl text-blue-400 mb-6">
            Tools
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {tools.map((item) => (
              <SkillCard
                key={item.skill}
                skill={item.skill}
                percentage={item.percentage}
              />
            ))}
          </div>

        </div>

        {/* Other */}

        <div>

          <h3 className="text-2xl text-blue-400 mb-6">
            Other Skills
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {other.map((item) => (
              <SkillCard
                key={item.skill}
                skill={item.skill}
                percentage={item.percentage}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}

export default Skills