import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { EnvelopeFill, Linkedin, Github, GeoAltFill, SendFill } from "react-bootstrap-icons";
import TrackVisibility from "react-on-screen";
import "animate.css";
import contactimg from "../assets/img/contact-img.svg";

const MY_EMAIL = "oluwamomiokpaise@gmail.com";

// Gmail web compose URL — opens in a new tab, no default-mail-app popup
const gmailCompose = (to, subject = "", body = "") =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export const Contact = () => {
    const formInitialDetails = {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
    };

    const [formDetails, setFormDetails] = useState(formInitialDetails);
    const [buttonText, setButtonText] = useState("Send Message");
    const [status, setStatus] = useState({});

    const onFormUpdate = (category, value) => {
        setFormDetails({ ...formDetails, [category]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { firstName, lastName, email, phone, message } = formDetails;

        if (!firstName || !email || !message) {
            setStatus({ success: false, message: "Please fill in your name, email, and a message." });
            return;
        }

        setButtonText("Opening Gmail...");
        const subject = `Portfolio inquiry from ${firstName} ${lastName}`.trim();
        const body = `Hi Mimi,\n\n${message}\n\n— ${firstName} ${lastName}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ""}`;
        window.open(gmailCompose(MY_EMAIL, subject, body), "_blank", "noopener,noreferrer");

        setTimeout(() => {
            setButtonText("Send Message");
            setStatus({ success: true, message: "Gmail should now be open in a new tab — send the email and I'll reply soon." });
            setFormDetails(formInitialDetails);
        }, 600);
    };

    return (
        <section className="contact" id="contact">
            <Container>
                <Row className="align-items-center">
                    {/* LEFT — pitch + direct contact */}
                    <Col md={6} lg={5}>
                        <TrackVisibility>
                            {({ isVisible }) => (
                                <div className={isVisible ? "animate__animated animate__fadeInLeft" : ""}>
                                    <span className="contact-tag">Let's work together</span>
                                    <h2 className="contact-heading">
                                        Have an idea or a project in mind?{" "}
                                        <span className="gradient-text">Let's build it.</span>
                                    </h2>
                                    <p className="contact-sub">
                                        Whether you need a new web app, want to polish an existing one, or just want to say hi — my inbox is open.
                                    </p>

                                    <div className="contact-direct">
                                        <a
                                            href={gmailCompose(MY_EMAIL)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="contact-direct__item"
                                        >
                                            <span className="contact-direct__icon"><EnvelopeFill size={18} /></span>
                                            <div>
                                                <span className="contact-direct__label">Email</span>
                                                <span className="contact-direct__value">{MY_EMAIL}</span>
                                            </div>
                                        </a>
                                        <a
                                            href="https://www.linkedin.com/in/okpaise-mimi-a384a524a"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="contact-direct__item"
                                        >
                                            <span className="contact-direct__icon"><Linkedin size={18} /></span>
                                            <div>
                                                <span className="contact-direct__label">LinkedIn</span>
                                                <span className="contact-direct__value">Okpaise Mimi</span>
                                            </div>
                                        </a>
                                        <a
                                            href="https://github.com/MiMoSa00"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="contact-direct__item"
                                        >
                                            <span className="contact-direct__icon"><Github size={18} /></span>
                                            <div>
                                                <span className="contact-direct__label">GitHub</span>
                                                <span className="contact-direct__value">@MiMoSa00</span>
                                            </div>
                                        </a>
                                        <div className="contact-direct__item contact-direct__item--static">
                                            <span className="contact-direct__icon"><GeoAltFill size={18} /></span>
                                            <div>
                                                <span className="contact-direct__label">Based in</span>
                                                <span className="contact-direct__value">Lagos, Nigeria · Open to remote</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </TrackVisibility>
                    </Col>

                    {/* RIGHT — form */}
                    <Col md={6} lg={{ span: 6, offset: 1 }}>
                        <TrackVisibility>
                            {({ isVisible }) => (
                                <div className={isVisible ? "animate__animated animate__fadeInRight contact-form-wrap" : "contact-form-wrap"}>
                                    <form onSubmit={handleSubmit} className="contact-form">
                                        <Row>
                                            <Col sm={6} className="px-2 mb-3">
                                                <label>First name</label>
                                                <input
                                                    type="text"
                                                    value={formDetails.firstName}
                                                    placeholder="Jane"
                                                    onChange={(e) => onFormUpdate("firstName", e.target.value)}
                                                />
                                            </Col>
                                            <Col sm={6} className="px-2 mb-3">
                                                <label>Last name</label>
                                                <input
                                                    type="text"
                                                    value={formDetails.lastName}
                                                    placeholder="Doe"
                                                    onChange={(e) => onFormUpdate("lastName", e.target.value)}
                                                />
                                            </Col>
                                            <Col sm={6} className="px-2 mb-3">
                                                <label>Email</label>
                                                <input
                                                    type="email"
                                                    value={formDetails.email}
                                                    placeholder="you@company.com"
                                                    onChange={(e) => onFormUpdate("email", e.target.value)}
                                                />
                                            </Col>
                                            <Col sm={6} className="px-2 mb-3">
                                                <label>Phone <span className="optional">(optional)</span></label>
                                                <input
                                                    type="tel"
                                                    value={formDetails.phone}
                                                    placeholder="+234 ..."
                                                    onChange={(e) => onFormUpdate("phone", e.target.value)}
                                                />
                                            </Col>
                                            <Col sm={12} className="px-2 mb-3">
                                                <label>What's on your mind?</label>
                                                <textarea
                                                    rows="5"
                                                    value={formDetails.message}
                                                    placeholder="Tell me about the project, timeline, or anything you'd like me to know..."
                                                    onChange={(e) => onFormUpdate("message", e.target.value)}
                                                ></textarea>
                                            </Col>
                                            <Col sm={12} className="px-2">
                                                <button type="submit" className="contact-submit">
                                                    <span>{buttonText}</span>
                                                    <SendFill size={16} />
                                                </button>
                                            </Col>
                                            {status.message && (
                                                <Col sm={12} className="px-2 mt-3">
                                                    <p className={`form-status ${status.success === false ? "danger" : "success"}`}>
                                                        {status.message}
                                                    </p>
                                                </Col>
                                            )}
                                        </Row>
                                    </form>
                                </div>
                            )}
                        </TrackVisibility>
                    </Col>
                </Row>
            </Container>
        </section>
    );
};