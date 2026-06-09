import { useState } from "react"
import { motion } from "framer-motion"

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [submitted, setSubmitted] =
    useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    setSubmitted(true)

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    })

    setTimeout(() => {
      setSubmitted(false)
    }, 3000)
  }

  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Contact Me
        </motion.h2>

        <div className="glass p-10 rounded-3xl">

          {submitted && (
            <div
              className="
              bg-green-500
              text-white
              p-3
              rounded-lg
              mb-6
              "
            >
              Message Sent Successfully!
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              value={formData.name}
              onChange={handleChange}
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              outline-none
              "
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              outline-none
              "
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              outline-none
              "
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Message"
              required
              value={formData.message}
              onChange={handleChange}
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              outline-none
              "
            />

            <button
              className="
              bg-blue-500
              px-8
              py-4
              rounded-xl
              hover:bg-blue-600
              transition
              "
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  )
}

export default Contact