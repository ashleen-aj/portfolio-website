import { motion } from "framer-motion"

function SkillCard({ skill, percentage }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass p-5 rounded-2xl"
    >
      <div className="flex justify-between mb-2">
        <h3 className="font-medium">
          {skill}
        </h3>

        <span className="text-blue-400">
          {percentage}%
        </span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-3">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{
            width: `${percentage}%`,
          }}
          transition={{
            duration: 1,
          }}
          className="h-3 rounded-full bg-blue-500"
        />
      </div>
    </motion.div>
  )
}

export default SkillCard