import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineX } from "react-icons/hi";

import "./Projects.css";
import { fadeUp } from "../../animations";

import erpDashboard from "../../assets/images/SistemaERP/Dashboard.png";
import erpLogin from "../../assets/images/SistemaERP/login.png";
import erpInventario from "../../assets/images/SistemaERP/Inventario.png";

const projects = [
    {
        title: "Sistema ERP — Resorcorp",
        status: "Implementado",
        description:
            "Aplicación web empresarial desarrollada con Java, Spring Boot y MySQL, orientada a la gestión de inventarios, productos, clientes y procesos de despacho.",

        features: [
            "Gestión de productos y clientes",
            "Control de inventarios",
            "Registro de ingresos y salidas",
            "Gestión de despachos",
            "Trazabilidad mediante Kardex",
            "Gestión de usuarios y roles"
        ],

        architecture: [
            { layer: "Frontend", items: ["Thymeleaf", "JavaScript"] },
            { layer: "Backend", items: ["Java", "Spring Boot", "Spring Security"] },
            { layer: "Base de datos", items: ["MySQL"] }
        ],

        screenshots: [
            { label: "Dashboard", src: erpDashboard },
            { label: "Login", src: erpLogin },
            { label: "Inventario", src: erpInventario }
        ]
    }
];

function ProjectCard({ project, onOpen }) {

    return (

        <motion.div
            className="project-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once:true }}
        >

            <div className="project-image">

                <img
                    src={project.screenshots[0].src}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                />

            </div>

            <div className="project-content">

                <span className="project-status">
                    {project.status}
                </span>

                <h3>
                    {project.title}
                </h3>

                <p>
                    {project.description}
                </p>

                <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onOpen(project)}
                >
                    Ver detalle
                </button>

            </div>

        </motion.div>

    );

}

function ProjectModal({ project, onClose }) {

    const [currentImage, setCurrentImage] = useState(0);
    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);

    useEffect(() => {

        const previousOverflow = document.body.style.overflow;
        const previouslyFocusedElement = document.activeElement;

        const handleKeyDown = (e) => {

            if (e.key === "Escape") onClose();

            if (e.key === "Tab" && modalRef.current) {
                const focusableElements = modalRef.current.querySelectorAll(
                    "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
                );
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];

                if (e.shiftKey && document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement?.focus();
                } else if (!e.shiftKey && document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement?.focus();
                }
            }

        };

        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();
        window.addEventListener("keydown", handleKeyDown);

        return () => {

            document.body.style.overflow = previousOverflow;

            window.removeEventListener("keydown", handleKeyDown);
            previouslyFocusedElement?.focus();

        };

    }, [onClose]);

    return createPortal(

        <motion.div
            className="modal-overlay"
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            onClick={onClose}
        >

            <motion.div
                className="modal-content"
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                aria-describedby="project-modal-description"
                initial={{ opacity:0, scale:.95, y:20 }}
                animate={{ opacity:1, scale:1, y:0 }}
                exit={{ opacity:0, scale:.95, y:20 }}
                transition={{ duration:.25 }}
                onClick={(e) => e.stopPropagation()}
            >

                <button
                    type="button"
                    className="modal-close"
                    ref={closeButtonRef}
                    onClick={onClose}
                    aria-label="Cerrar"
                >
                    <HiOutlineX />
                </button>

                <div className="project-media">

                    <div className="project-image">

                        <AnimatePresence mode="wait">

                            <motion.img
                                key={currentImage}
                                src={project.screenshots[currentImage].src}
                                alt={`${project.title} - ${project.screenshots[currentImage].label}`}
                                loading="lazy"
                                decoding="async"
                                initial={{ opacity:0, scale:.97 }}
                                animate={{ opacity:1, scale:1 }}
                                exit={{ opacity:0, scale:.97 }}
                                transition={{ duration:.35 }}
                            />

                        </AnimatePresence>

                    </div>

                    <div className="project-thumbs">

                        {project.screenshots.map((shot, i) => (

                            <button
                                type="button"
                                key={shot.label}
                                className={i === currentImage ? "active" : ""}
                                onClick={() => setCurrentImage(i)}
                                aria-label={shot.label}
                                aria-pressed={i === currentImage}
                            >
                                <img src={shot.src} alt={shot.label} loading="lazy" decoding="async" />
                            </button>

                        ))}

                    </div>

                </div>

                <div className="project-content">

                    <span className="project-status">
                        {project.status}
                    </span>

                    <h3 id="project-modal-title">
                        {project.title}
                    </h3>

                    <p id="project-modal-description">
                        {project.description}
                    </p>

                    <div className="project-features">

                        {project.features.map((feature) => (

                            <span className="feature-chip" key={feature}>
                                {feature}
                            </span>

                        ))}

                    </div>

                    <div className="project-architecture">

                        {project.architecture.map((layer) => (

                            <div className="arch-layer" key={layer.layer}>

                                <span className="arch-layer-name">
                                    {layer.layer}
                                </span>

                                <div className="arch-layer-items">

                                    {layer.items.map((item) => (

                                        <span key={item}>
                                            {item}
                                        </span>

                                    ))}

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </motion.div>

        </motion.div>,

        document.body

    );

}

function Projects() {

    const [selectedProject, setSelectedProject] = useState(null);

    return (

        <section className="projects" id="projects">

            <div className="projects-container">

                <div className="section-header">

                    <span className="section-tag">
                        Proyectos
                    </span>

                    <h2 className="section-title">
                        Algunos de mis trabajos
                    </h2>

                    <p>
                        Estos proyectos representan mi experiencia desarrollando
                        aplicaciones web modernas.
                    </p>

                </div>

                <div className="projects-grid">

                    {projects.map((project, index) => (

                        <ProjectCard project={project} key={index} onOpen={setSelectedProject} />

                    ))}

                </div>

            </div>

            <AnimatePresence>

                {selectedProject && (

                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />

                )}

            </AnimatePresence>

        </section>

    );

}

export default Projects;
