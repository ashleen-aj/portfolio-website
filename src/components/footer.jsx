import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa"

function Footer() {
  return (
    <footer className="py-10 mt-20 border-t border-slate-700">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <div className="flex justify-center gap-6 text-2xl mb-6">

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:yourmail@gmail.com">
            <FaEnvelope />
          </a>

        </div>

        <p className="text-gray-400">
          © 2026 All Rights Reserved
        </p>

        <p className="mt-2 text-blue-400">
          Designed & Developed by ASHLEEN AJ
        </p>

      </div>

    </footer>
  )
}

export default Footer