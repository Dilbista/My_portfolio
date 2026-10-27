import "./Skills.css";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaLaravel,
  FaDocker,
  FaGitAlt,
  FaAws,
  FaPython,
  FaMicrosoft,
} from "react-icons/fa";

import {
  SiPhp,
  SiMysql,
  SiGithub,
  SiDotnet,
} from "react-icons/si";

const iconMap = {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaLaravel,
  FaDocker,
  FaGitAlt,
  FaAws,
  FaPython,
  FaMicrosoft,
  SiPhp,
  SiMysql,
  SiGithub,
  SiDotnet,
};

const skills = [
  {
    id: 1,
    name: "HTML5",
    icon: "FaHtml5",
    level: 95,
    color: "#E34F26",
  },
  {
    id: 2,
    name: "CSS3",
    icon: "FaCss3Alt",
    level: 90,
    color: "#1572B6",
  },
  {
    id: 3,
    name: "JavaScript",
    icon: "FaJs",
    level: 85,
    color: "#F7DF1E",
  },
  {
    id: 4,
    name: "React",
    icon: "FaReact",
    level: 85,
    color: "#61DAFB",
  },
  {
    id: 5,
    name: "PHP",
    icon: "SiPhp",
    level: 80,
    color: "#777BB4",
  },
  {
    id: 6,
    name: "Laravel",
    icon: "FaLaravel",
    level: 80,
    color: "#FF2D20",
  },
  {
    id: 7,
    name: "MySQL",
    icon: "SiMysql",
    level: 75,
    color: "#4479A1",
  },
  {
    id: 8,
    name: "Python",
    icon: "FaPython",
    level: 65,
    color: "#3776AB",
  },
  {
    id: 9,
    name: "C#",
    icon: "",
    level: 65,
    color: "#68217A",
  },
  {
    id: 10,
    name: ".NET",
    icon: "SiDotnet",
    level: 65,
    color: "#512BD4",
  },
  {
    id: 11,
    name: "Docker",
    icon: "FaDocker",
    level: 65,
    color: "#2496ED",
  },
  {
    id: 12,
    name: "AWS",
    icon: "FaAws",
    level: 65,
    color: "#FF9900",
  },
  {
    id: 13,
    name: "Git",
    icon: "FaGitAlt",
    level: 80,
    color: "#F05032",
  },
  {
    id: 14,
    name: "GitHub",
    icon: "SiGithub",
    level: 85,
    color: "#FFFFFF",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <h2 className="skills-title">Skills</h2>

        <p className="skills-description">
          Technologies and tools I use to build modern web applications
          and software solutions.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon];

            return (
              <div className="skill-card" key={skill.id}>
                <div
                  className="skill-icon"
                  style={{ color: skill.color }}
                >
                  {Icon ? (
                    <Icon />
                  ) : (
                    <span className="skill-text-icon">
                      {skill.name === "C#" ? "C#" : ".NET"}
                    </span>
                  )}
                </div>

                <h3>{skill.name}</h3>

                <div className="skill-progress">
                  <div
                    className="skill-progress-bar"
                    style={{
                      width: `${skill.level}%`,
                      backgroundColor: skill.color,
                    }}
                  />
                </div>

                <span className="skill-level">{skill.level}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
