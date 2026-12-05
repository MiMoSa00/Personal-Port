import { Col } from "react-bootstrap";
import { BoxArrowUpRight, Github } from "react-bootstrap-icons";

// Pseudo-random but stable per index so the scatter looks organic but repeatable
const scatterOffsets = [
    { x: -160, y: -80, r: -12 },
    { x: 180, y: -120, r: 10 },
    { x: -120, y: 120, r: 8 },
    { x: 200, y: 80, r: -14 },
    { x: -200, y: -40, r: 6 },
    { x: 140, y: 140, r: -8 },
    { x: -80, y: -140, r: 12 },
    { x: 120, y: -40, r: -6 },
    { x: -180, y: 60, r: 10 },
];

export const ProjectCard = ({ title, description, imgUrl, link, github, tech = [], index = 0, revealed = false }) => {
    const offset = scatterOffsets[index % scatterOffsets.length];
    const styleVars = {
        '--scatter-x': `${offset.x}px`,
        '--scatter-y': `${offset.y}px`,
        '--scatter-rot': `${offset.r}deg`,
        '--settle-delay': `${1.6 + index * 0.35}s`,
    };

    return (
        <Col sm={12} md={6} lg={4} className="mb-4">
            <div
                className={`proj-imgbx proj-reveal ${revealed ? 'proj-reveal--in' : ''}`}
                style={styleVars}
            >
                <div className="proj-img-wrap">
                    <img src={imgUrl} alt={title} loading="lazy" />
                    <div className="proj-overlay">
                        <div className="proj-links">
                            {link && (
                                <a href={link} target="_blank" rel="noopener noreferrer" className="proj-btn">
                                    <BoxArrowUpRight size={14} /> Live
                                </a>
                            )}
                            {github && (
                                <a href={github} target="_blank" rel="noopener noreferrer" className="proj-btn proj-btn--ghost">
                                    <Github size={14} /> Code
                                </a>
                            )}
                        </div>
                    </div>
                </div>
                <div className="proj-txtx">
                    <h4>{title}</h4>
                    <span>{description}</span>
                    {tech.length > 0 && (
                        <div className="proj-tech">
                            {tech.map((t, i) => <span key={i} className="proj-tag">{t}</span>)}
                        </div>
                    )}
                </div>
            </div>
        </Col>
    );
};