import { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import { ArrowRightCircle } from "react-bootstrap-icons";
import heroCode from '../assets/img/hero-code.svg';
import { FloatingShapes } from './FloatingShapes';
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Banner = () => {
    const [loopNum, setLoopNum] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const toRotate = ["Software Developer", "Full-Stack Engineer", "Cybersecurity Enthusiast", "Author & Writer"];
    const [text, setText] = useState('');
    const [delta, setDelta] = useState(300 - Math.random() * 100);
    const period = 2000;

    useEffect(() => {
        let ticker = setInterval(() => { tick(); }, delta);
        return () => { clearInterval(ticker); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text]);

    const tick = () => {
        let i = loopNum % toRotate.length;
        let fullText = toRotate[i];
        let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);
        setText(updatedText);
        if (isDeleting) setDelta(prevDelta => prevDelta / 2);
        if (!isDeleting && updatedText === fullText) {
            setIsDeleting(true);
            setDelta(period);
        } else if (isDeleting && updatedText === '') {
            setIsDeleting(false);
            setLoopNum(loopNum + 1);
            setDelta(500);
        }
    };

    const handleConnect = () => {
        const target = document.getElementById('contact');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="banner" id="home">
            {/* Code image as atmospheric background */}
            <div
                className="banner-code-bg"
                style={{ backgroundImage: `url(${heroCode})` }}
                aria-hidden="true"
            ></div>
            <div className="banner-code-overlay" aria-hidden="true"></div>

            {/* Deep background orbs (warm + cool) */}
            <div className="banner-orb banner-orb--coral" aria-hidden="true"></div>
            <div className="banner-orb banner-orb--purple" aria-hidden="true"></div>
            <div className="banner-orb banner-orb--blue" aria-hidden="true"></div>

            {/* Floating 3D shapes that morph between cube / sphere / ring */}
            <FloatingShapes />

            {/* Grid texture */}
            <div className="banner-grid" aria-hidden="true"></div>

            <Container className="banner-content">
                <TrackVisibility>
                    {({ isVisible }) =>
                        <div className={isVisible ? "animate__animated animate__fadeIn hero-inner" : "hero-inner"}>
                            <span className="tagline animate__animated animate__fadeInUp">Available for new projects</span>

                            <h1 className="hero-headline animate__animated animate__fadeInUp animate__delay-1s">
                                <span className="hero-line">Hi, I'm</span>
                                <span className="hero-line hero-name">
                                    <span className="name-gradient">Mimi.</span>
                                </span>
                                <span className="hero-line hero-role">
                                    <span className="wrap">{text}</span><span className="cursor-blink">|</span>
                                </span>
                            </h1>

                            <p className="hero-sub animate__animated animate__fadeInUp animate__delay-2s">
                                Software developer and author with nearly five years of experience building
                                fast, thoughtful web products — grounded in cybersecurity fundamentals,
                                with a growing focus on ethical hacking.
                            </p>

                            <div className="hero-cta-row animate__animated animate__fadeInUp animate__delay-3s">
                                <button onClick={handleConnect} className="cta-button">
                                    Let's connect <ArrowRightCircle size={22} />
                                </button>
                                <a href="#projects" className="cta-ghost">
                                    See my work
                                </a>
                            </div>
                        </div>}
                </TrackVisibility>
            </Container>

            <div className="scroll-indicator" aria-hidden="true">
                <span></span>
            </div>
        </section>
    );
};