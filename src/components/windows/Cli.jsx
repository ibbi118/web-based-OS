import React from "react"
import ReactConsoleEmulator from "react-console-emulator"
import MacWindow from "./MacWindow"
import "./cli.scss"

const commands = {
  about: {
    description: "About me",
    fn: () =>
      "I am Muhammad Ibraheem, a MERN Stack Developer 🚀"
  },

  skills: {
    description: "My skills",
    fn: () => `
Frontend:
- React
- JavaScript
- HTML / CSS / SCSS

Backend:
- Node.js
- Express.js
- MongoDB
`
  },

  projects: {
    description: "My projects",
    fn: () => `
• Web-based macOS Portfolio
• GitHub Viewer
• React Terminal Emulator
• Notes App
`
  },

  certs: {
    description: "Certifications",
    fn: () => "✔ Microsoft AZ-900 (Azure Fundamentals)"
  },

  contact: {
    description: "Contact info",
    fn: () => `
Email    → ibbi@example.com
LinkedIn → linkedin.com/in/muhammad-ibraheem-41629624a
`
  },

  github: {
    description: "Open GitHub",
    fn: () => {
      window.open("https://github.com/", "_blank")
      return "Opening GitHub..."
    }
  },

  linkedin: {
    description: "Open LinkedIn",
    fn: () => {
      window.open(
        "https://www.linkedin.com/in/muhammad-ibraheem-41629624a/",
        "_blank"
      )
      return "Opening LinkedIn..."
    }
  },

  date: {
    description: "Show date & time",
    fn: () => new Date().toLocaleString()
  }
}

const Cli = ({ windowName, setWindow }) => {
  return (
    <MacWindow windowName={windowName} setWindow={setWindow}>
      <div className="cli-window">
        <ReactConsoleEmulator
          commands={commands}
          noDefaults   // 🔥 FIX FOR HELP ERROR
          welcomeMessage={[
            "👋 Welcome to IbraheemJutt macOS Terminal",
            "Type commands like: about, skills, projects"
          ]}
          promptLabel="ibraheem@macbook:~$"
          errorText="zsh: command not found 😅"
          autoFocus
          noTypingAnimation
          style={{ height: "100%" }}
        />
      </div>
    </MacWindow>
  )
}

export default Cli
