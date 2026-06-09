import { useEffect, useState } from "react"
import { FaArrowUp } from "react-icons/fa"

function ScrollTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.scrollY > 300)
    }

    window.addEventListener(
      "scroll",
      toggleVisible
    )

    return () =>
      window.removeEventListener(
        "scroll",
        toggleVisible
      )
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    visible && (
      <button
        onClick={scrollToTop}
        className="
        fixed
        bottom-8
        right-8
        bg-blue-500
        p-4
        rounded-full
        shadow-lg
        hover:bg-blue-600
        transition
        "
      >
        <FaArrowUp />
      </button>
    )
  )
}

export default ScrollTop