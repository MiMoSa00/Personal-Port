import { useEffect, useRef, useState } from "react";
import { Col, Container, Row, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import colorSharp2 from '../assets/img/color-sharp2.png';
import projImg1 from '../assets/img/prj1 (2).png';
import projImg2 from '../assets/img/prj3.png';
import projImg3 from '../assets/img/prj1 (1).png';
import projImg4 from '../assets/img/prj4.png';
import projImg5 from '../assets/img/prj5.png';
import aetherImg from '../assets/img/aether-os.png';
import learnflexImg from '../assets/img/learnflex.png';
import cracksuiteImg from '../assets/img/cracksuite.png';
import adautoxImg from '../assets/img/adautox.svg';
import TrackVisibility from 'react-on-screen';
import 'animate.css';

export const Projects = () => {
    const [revealed, setRevealed] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        if (!sectionRef.current) return;
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setRevealed(true);
                        observer.disconnect();
                    }
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);
    const webProjects = [
        {
            title: "Shopr — Modern Fashion E-Commerce",
            description: "A responsive fashion e-commerce site with dynamic product listings, authentication, cart & reviews, mobile-friendly nav, and dark mode.",
            imgUrl: projImg4,
            link: "https://shopperroo-zzg5-git-master-mimosa00s-projects.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["Next.js", "TypeScript", "Tailwind", "Sanity CMS", "Clerk"],
        },
        {
            title: "Timbu — Fashion Store",
            description: "A modern clothing store with Men's and Women's collections, smooth animations, and an optimized mobile experience. Built during HNG.",
            imgUrl: projImg5,
            link: "https://shopperroo-zzg5-git-master-mimosa00s-projects.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind", "Zustand"],
        },
        {
            title: "CasePoint — Phone Case Studio",
            description: "A storefront where customers don't just buy phone cases — they participate remotely in the production process.",
            imgUrl: projImg1,
            link: "https://casepoint-sb89.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["Next.js", "React", "Stripe", "Tailwind"],
        },
        {
            title: "Reni — Banking for Builders",
            description: "A banking platform tailored to developers and founders, with transaction tooling and email-app integrations for fast workflows.",
            imgUrl: projImg2,
            link: "https://new-reni.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["Next.js", "TypeScript", "Plaid", "Appwrite"],
        },
        {
            title: "Laundromat — On-Demand Laundry",
            description: "Customers schedule pickup, track the laundry process live from their phone, and pay in-app. Hands-off convenience.",
            imgUrl: projImg3,
            link: "https://laundromat-sable.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["React", "Node.js", "Express", "MongoDB"],
        },
        {
            title: "Aether OS — Business Operating System",
            description: "Run your business smarter, all in one place. Send invoices in Naira, manage clients and tasks, track time, and let AI handle the hard stuff — built for African businesses.",
            imgUrl: aetherImg,
            link: "https://aether-os-personal.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["Next.js", "TypeScript", "Supabase", "Stripe", "AI"],
        },
        {
            title: "LearnFlex — Course Discovery",
            description: "Discover courses from verified providers with flexible payment options including installments. Over 1,000+ courses across categories to unlock your potential.",
            imgUrl: learnflexImg,
            link: "https://learnflexx-mo3q.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["Next.js", "TypeScript", "Tailwind", "Payments"],
        },
        {
            title: "Convenient Rental — Roommate & Listings",
            description: "A Next.js web app that helps people find roommates and list properties, with authentication and a clean rental workflow.",
            imgUrl: projImg3,
            link: "",
            github: "https://github.com/MiMoSa00",
            tech: ["Next.js", "TypeScript", "Prisma", "NextAuth"],
        },
    ];

    const securityProjects = [
        {
            title: "CrackSuite — Professional Red Team Toolkit",
            description: "Five purpose-built offensive security tools in one interface: hash cracking (MD5, SHA-1/256/512, PBKDF2), AES-GCM passphrase attacks, XORShift cipher brute-force, steganography extraction, and multi-format archive cracking (ZIP, RAR, 7z).",
            imgUrl: cracksuiteImg,
            link: "https://cracksuite-olive.vercel.app/",
            github: "https://github.com/MiMoSa00",
            tech: ["Python", "Red Team", "Hashing", "Stego", "Pen Testing"],
        },
        {
            title: "ADAutoX — Enterprise AD Automation Framework",
            description: "A modular PowerShell framework for safe, enterprise-scale Active Directory automation. Features a 4-phase pipeline (Preflight → Provision → Verify → Report), an HMAC-protected transactional rollback ledger that recovers cleanly from crashes, DPAPI-protected credential exports, unbiased cryptographic password generation, and structured JSONL audit logging with correlation IDs. Cross-platform (Windows / Linux / macOS on PS 7+), with 22 unit tests that run without a live domain controller.",
            imgUrl: adautoxImg,
            link: "",
            github: "https://github.com/MiMoSa00/ADAutoX",
            tech: ["PowerShell", "Active Directory", "DPAPI", "HMAC", "Pester", "Cross-Platform"],
        },
    ];

    return (
        <section className="project" id="projects" ref={sectionRef}>
            <Container>
                <Row>
                    <Col>
                        <TrackVisibility>
                            {({ isVisible }) =>
                                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                                    <h2>Projects</h2>
                                    <p>A selection of the work I've shipped — web apps, security tooling, and writing.</p>
                                </div>}
                        </TrackVisibility>
                        <Tab.Container id="projects-tabs" defaultActiveKey="web">
                            <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                                <Nav.Item>
                                    <Nav.Link eventKey="web">Web Apps</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="security">Cybersecurity</Nav.Link>
                                </Nav.Item>
                            </Nav>
                            <Tab.Content>
                                <Tab.Pane eventKey="web">
                                    <Row>
                                        {webProjects.map((project, index) => (
                                            <ProjectCard key={index} index={index} revealed={revealed} {...project} />
                                        ))}
                                    </Row>
                                </Tab.Pane>
                                <Tab.Pane eventKey="security">
                                    <Row>
                                        {securityProjects.map((project, index) => (
                                            <ProjectCard key={index} index={index} revealed={revealed} {...project} />
                                        ))}
                                    </Row>
                                </Tab.Pane>
                            </Tab.Content>
                        </Tab.Container>
                    </Col>
                </Row>
            </Container>

            <img className="background-image-right" src={colorSharp2} alt="Image" />
        </section>
    );
};