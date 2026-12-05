import { Col, Container, Row } from "react-bootstrap";
import TrackVisibility from 'react-on-screen';
import 'animate.css';
import colorSharp from '../assets/img/color-sharp.png';

const ICON = (name, slug, color) => ({
  name,
  img: `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug}`,
  color,
});

const categories = [
  {
    title: "Development",
    subtitle: "Languages & frameworks I build with every day",
    skills: [
      ICON("Python", "python/python-original.svg", "#3776AB"),
      ICON("JavaScript", "javascript/javascript-original.svg", "#F7DF1E"),
      ICON("TypeScript", "typescript/typescript-original.svg", "#3178C6"),
      ICON("React", "react/react-original.svg", "#61DAFB"),
      ICON("Next.js", "nextjs/nextjs-original.svg", "#ffffff"),
      ICON("Vue.js", "vuejs/vuejs-original.svg", "#4FC08D"),
      ICON("Django", "django/django-plain.svg", "#092E20"),
      ICON("Tailwind", "tailwindcss/tailwindcss-original.svg", "#38BDF8"),
      ICON("HTML5", "html5/html5-original.svg", "#E34F26"),
      ICON("CSS3", "css3/css3-original.svg", "#1572B6"),
    ],
  },
  {
    title: "Data & Platforms",
    subtitle: "Where my apps store, serve, and ship from",
    skills: [
      ICON("MySQL", "mysql/mysql-original.svg", "#00758F"),
      ICON("MongoDB", "mongodb/mongodb-original.svg", "#4DB33D"),
      ICON("Supabase", "supabase/supabase-original.svg", "#3ECF8E"),
      ICON("Prisma", "prisma/prisma-original.svg", "#ffffff"),
      ICON("Node.js", "nodejs/nodejs-original.svg", "#339933"),
      ICON("Express", "express/express-original.svg", "#ffffff"),
      ICON("Git", "git/git-original.svg", "#F05032"),
      ICON("Vercel", "vercel/vercel-original.svg", "#ffffff"),
      ICON("Figma", "figma/figma-original.svg", "#F24E1E"),
    ],
  },
  {
    title: "Cybersecurity",
    subtitle: "Grounded in security fundamentals, now diving into ethical hacking",
    skills: [
      ICON("Security+", "linux/linux-original.svg", "#AA367C"),
      ICON("Ethical Hacking", "linux/linux-original.svg", "#4A2FBD"),
      ICON("Linux", "linux/linux-original.svg", "#FCC624"),
      ICON("Network Security", "linux/linux-original.svg", "#647DEE"),
      ICON("Red Team", "linux/linux-original.svg", "#E94560"),
    ],
  },
];

export const Skills = () => {
  return (
    <section className="skill" id="skills">
      <Container>
        <Row>
          <Col>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn skill-bx" : "skill-bx"}>
                  <h2>Skills</h2>
                  <p>A snapshot of the tools and disciplines I use to design, build, and secure modern web products.</p>
                  <div className="skill-grid">
                    {categories.map((cat, idx) => (
                      <div className="skill-card" key={idx} style={{ animationDelay: `${idx * 0.15}s` }}>
                        <div className="skill-card__header">
                          <h4>{cat.title}</h4>
                          <p>{cat.subtitle}</p>
                        </div>
                        <div className="skill-card__icons">
                          {cat.skills.map((skill, sIdx) => (
                            <div
                              className="skill-pill"
                              key={sIdx}
                              style={{ '--glow': skill.color }}
                            >
                              <img src={skill.img} alt={skill.name} />
                              <span>{skill.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-left" src={colorSharp} alt="Image" />
    </section>
  );
};