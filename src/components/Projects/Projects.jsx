import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaBuilding, FaCalendarAlt, FaImages } from "react-icons/fa";
import { HiOutlineX } from "react-icons/hi";

import "./Projects.css";
import { fadeUp } from "../../animations";
import { projects } from "../../data/portfolio";

function FeaturedProject({ project, onOpen }) {
    return (
        <motion.article className="featured-project surface-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: .15 }}>
            <button type="button" className="featured-project-media" onClick={() => onOpen(project)} aria-label={`Abrir galería de ${project.name}`}>
                <img src={project.cover} alt={`Vista principal de ${project.name}`} width="1200" height="632" loading="lazy" decoding="async" />
                <span><FaImages aria-hidden="true" /> {project.gallery.length} captura disponible</span>
            </button>

            <div className="featured-project-content">
                <div className="project-kickers">
                    <span><FaBuilding /> {project.category}</span>
                    <span className="project-status">{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.shortDescription}</p>
                <div className="project-meta"><span><FaCalendarAlt /> {project.date}</span><span>Aplicación web empresarial</span></div>
                <ul className="project-tech">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                <div className="project-actions">
                    <button type="button" className="btn-primary" onClick={() => onOpen(project)}>Ver detalles</button>
                    {project.gallery.length > 1 && <button type="button" className="btn-secondary" onClick={() => onOpen(project)}><FaImages /> Ver galería</button>}
                </div>
            </div>
        </motion.article>
    );
}

function ProjectModal({ project, onClose }) {
    const [currentImage, setCurrentImage] = useState(0);
    const [isImageExpanded, setIsImageExpanded] = useState(false);
    const modalRef = useRef(null);
    const closeButtonRef = useRef(null);
    const touchStartX = useRef(null);

    const showPrevious = useCallback(() => {
        setCurrentImage((current) => (current - 1 + project.gallery.length) % project.gallery.length);
    }, [project.gallery.length]);

    const showNext = useCallback(() => {
        setCurrentImage((current) => (current + 1) % project.gallery.length);
    }, [project.gallery.length]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const previouslyFocused = document.activeElement;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") onClose();
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();

            if (event.key === "Tab" && modalRef.current) {
                const elements = [...modalRef.current.querySelectorAll("button, [href], summary, [tabindex]:not([tabindex='-1'])")];
                const first = elements[0];
                const last = elements[elements.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last?.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first?.focus();
                }
            }
        };

        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
            previouslyFocused?.focus();
        };
    }, [onClose, showNext, showPrevious]);

    const handlePointerDown = (event) => { touchStartX.current = event.clientX; };
    const handlePointerUp = (event) => {
        if (touchStartX.current === null) return;
        const distance = event.clientX - touchStartX.current;
        if (Math.abs(distance) > 55) distance > 0 ? showPrevious() : showNext();
        touchStartX.current = null;
    };

    return createPortal(
        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
            <motion.div
                className={`project-modal${isImageExpanded ? " project-modal--image-expanded" : ""}`}
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                aria-describedby="project-modal-description"
                initial={{ opacity: 0, scale: .97, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: .97, y: 24 }}
                onClick={(event) => event.stopPropagation()}
            >
                <button type="button" className="modal-close" ref={closeButtonRef} onClick={onClose} aria-label="Cerrar detalle del proyecto"><HiOutlineX /></button>

                <div className="project-gallery" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}>
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={project.gallery[currentImage].src}
                            src={project.gallery[currentImage].src}
                            alt={`${project.name}: ${project.gallery[currentImage].label}`}
                            width="1200"
                            height="632"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            decoding="async"
                        />
                    </AnimatePresence>
                    <button
                        type="button"
                        className="gallery-expand"
                        onClick={() => setIsImageExpanded((expanded) => !expanded)}
                        aria-pressed={isImageExpanded}
                    >
                        {isImageExpanded ? "Volver al detalle" : "Ampliar imagen"}
                    </button>
                    {project.gallery.length > 1 && (
                        <>
                            <div className="gallery-controls">
                                <button type="button" onClick={showPrevious} aria-label="Imagen anterior"><FaArrowLeft /></button>
                                <span aria-live="polite">{currentImage + 1} / {project.gallery.length} · {project.gallery[currentImage].label}</span>
                                <button type="button" onClick={showNext} aria-label="Imagen siguiente"><FaArrowRight /></button>
                            </div>
                            <div className="gallery-thumbnails">
                                {project.gallery.map((image, index) => (
                                    <button type="button" className={index === currentImage ? "active" : ""} onClick={() => setCurrentImage(index)} aria-label={`Mostrar ${image.label}`} aria-pressed={index === currentImage} key={image.label}>
                                        <img src={image.src} alt="" loading="lazy" width="180" height="95" />
                                    </button>
                                ))}
                            </div>
                        </>
                    )}
                </div>

                <div className="project-modal-content">
                    <div className="project-kickers"><span>{project.category}</span><span className="project-status">{project.status}</span></div>
                    <h3 id="project-modal-title">{project.name}</h3>
                    <section className="project-overview">
                        <span>Descripción general</span>
                        <p id="project-modal-description" className="project-lead">{project.description}</p>
                    </section>

                    <div className="project-story-grid">
                        <section><span>01</span><h4>Contexto</h4><p>{project.context}</p></section>
                        <section><span>02</span><h4>Objetivo</h4><p>{project.objective}</p></section>
                        <section><span>03</span><h4>Mi participación</h4><p>{project.participation}</p></section>
                    </div>

                    <section className="project-detail-section">
                        <h4>Funcionalidades principales</h4>
                        <ul className="project-feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    </section>

                    <section className="project-detail-section">
                        <h4>Arquitectura técnica simplificada</h4>
                        <div className="project-architecture">{project.architecture.map((layer, index) => <div key={layer}><span>{layer}</span>{index < project.architecture.length - 1 && <FaArrowRight aria-hidden="true" />}</div>)}</div>
                    </section>

                    <div className="project-state"><span>Estado del proyecto</span><strong>{project.status}</strong></div>
                </div>
            </motion.div>
        </motion.div>,
        document.body
    );
}

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);
    const publicProjects = projects.filter((project) => project.public);

    return (
        <section className="projects section-shell" id="projects">
            <div className="section-heading">
                <span className="section-tag">Trabajo seleccionado</span>
                <h2 className="section-title">Proyectos destacados</h2>
                <p>Una selección de proyectos empresariales, académicos y personales que reflejan conocimientos en desarrollo de software, gestión de información y soluciones tecnológicas.</p>
            </div>

            <div className="projects-list">{publicProjects.map((project) => <FeaturedProject project={project} onOpen={setSelectedProject} key={project.id} />)}</div>

            <AnimatePresence>{selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
        </section>
    );
}

export default Projects;
