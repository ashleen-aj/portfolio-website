import { motion } from "framer-motion"

import certifications from "../data/certifications"

import CertificationCard from "../components/certificationcard"

function Certifications() {
  return (
    <section
      id="certifications"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-center mb-16"
        >
          Certifications
        </motion.h2>

        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
          "
        >
          {certifications.map(
            (certificate, index) => (
              <CertificationCard
                key={index}
                certificate={certificate}
              />
            )
          )}
        </div>

      </div>
    </section>
  )
}

export default Certifications