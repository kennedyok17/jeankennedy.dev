import { motion } from "framer-motion";
import { FaArrowRight, FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";
import { HiOutlineChevronDown } from "react-icons/hi";

import "./Experience.css";
import { fadeUp, staggerContainer } from "../../animations";
import { experiences, technologyIcons } from "../../data/portfolio";

function Experience() {
    return (
        <section className="experience section-shell" id="experience">
            <div className="section-heading">
                <span className="section-tag">Trayectoria</span>
                <h2 className="section-title">Experiencia profesional</h2>
                <p>Experiencia real en desarrollo de sistemas empresariales y soporte técnico de telecomunicaciones, presentada desde la posición más reciente.</p>
            </div>

            <motion.div className="experience-timeline" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: .12 }}>
                {experiences.map((experience, index) => (
                    <motion.article className="timeline-item" variants={fadeUp} key={experience.id}>
                        <div className="timeline-marker" aria-hidden="true"><span>0{index + 1}</span></div>
                        <div className="timeline-card surface-card">
                            <div className="timeline-topline">
                                <span className="timeline-type"><FaBriefcase /> {experience.type}</span>
                                <time>{experience.period}</time>
                            </div>
                            <div className="timeline-heading">
                                <div>
                                    <p className="timeline-company">{experience.company}</p>
                                    <h3>{experience.role}</h3>
                                </div>
                                <div className="timeline-meta">
                                    <span><FaMapMarkerAlt /> {experience.location}</span>
                                    <span>{experience.modality}</span>
                                </div>
                            </div>
                            <p className="timeline-description">{experience.description}</p>

                            <ul className="timeline-tech" aria-label={`Tecnologías y herramientas en ${experience.company}`}>
                                {experience.technologies.map((technology) => {
                                    const Icon = technologyIcons[technology];
                                    return <li key={technology}>{Icon && <Icon aria-hidden="true" />}{technology}</li>;
                                })}
                            </ul>

                            <details className="timeline-details">
                                <summary>Ver responsabilidades <HiOutlineChevronDown aria-hidden="true" /></summary>
                                <ul>{experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
                            </details>

                            {experience.projectHref && (
                                <a className="timeline-project" href={experience.projectHref}>Ver proyecto relacionado <FaArrowRight aria-hidden="true" /></a>
                            )}
                        </div>
                    </motion.article>
                ))}
            </motion.div>
        </section>
    );
}

export default Experience;
