import { Col, Container, Row } from "react-bootstrap";
import { Linkedin, Github, Instagram, EnvelopeFill } from "react-bootstrap-icons";
import { MailchimpForm } from "./MailchimpForm";

export const Footer = () => {
    const year = new Date().getFullYear();

    const scrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="footer">
            <Container>
                {/* Newsletter sits inside the footer now, no overlap */}
                <MailchimpForm />

                <Row className="footer-main align-items-center">
                    <Col md={6} className="footer-brand-col">
                        <a href="#home" onClick={scrollToTop} className="footer-brand">
                            <span className="brand-name">Mimi</span>
                            <span className="brand-dot"></span>
                        </a>
                        <p className="footer-tag">
                            Software developer, cybersecurity enthusiast and author.
                        </p>
                    </Col>
                    <Col md={6} className="footer-social-col text-center text-md-end">
                        <div className="social-icon footer-social">
                            <a href="mailto:oluwamomiokpaise@gmail.com" aria-label="Email">
                                <EnvelopeFill size={18} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/okpaise-mimi-a384a524a"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={18} />
                            </a>
                            <a
                                href="https://github.com/MiMoSa00"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <Github size={18} />
                            </a>
                            <a
                                href="https://www.instagram.com/dramaqueen._101/?hl=en"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <Instagram size={18} />
                            </a>
                        </div>
                        <p className="footer-copy">© {year} Mimi · All rights reserved</p>
                    </Col>
                </Row>
            </Container>
        </footer>
    );
};