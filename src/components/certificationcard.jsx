import { motion } from "framer-motion"
import { FaAward } from "react-icons/fa"

function CertificationCard({ certificate }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -8,
      }}
      transition={{
        duration: 0.3,
      }}
      className="glass p-6 rounded-3xl"
    >
      <div className="flex items-center gap-3 mb-4">

        <FaAward
          className="text-blue-400 text-3xl"
        />

        <h3 className="text-xl font-semibold">
          {certificate.title}
        </h3>

      </div>

      <p className="text-gray-300 mb-2">
        Issued by: {certificate.issuer}
      </p>

      <p className="text-gray-400 mb-5">
        {certificate.date}
      </p>

      <a
        href={certificate.credential}
        target="_blank"
        rel="noreferrer"
        className="
        inline-block
        bg-blue-500
        px-5
        py-2
        rounded-xl
        hover:bg-blue-600
        transition
        "
      >
        View Certificate
      </a>
    </motion.div>
  )
}

export default CertificationCard