import { motion } from "framer-motion";

import "./Experience.css";
import { fadeUp, staggerContainer } from "../../animations";

const experiences = [
    {
        company: "RESORCORP S.A.C",
        role: "Practicante de Desarrollo de Software",
        period: "Marzo 2026 – Julio 2026",
        summary:
            "Participé en el análisis, diseño, desarrollo e implementación de un sistema web de inventarios y despacho utilizado por la empresa.",
        highlights: [
            "Desarrollo con Java, Spring Boot, Thymeleaf, JavaScript y MySQL.",
            "Implementación de funcionalidades de inventario, productos, clientes, despachos y Kardex."
        ]
    },
    {
        company: "LEVEL7 S.A.C.",
        role: "Técnico de Telecomunicaciones",
        period: "Agosto 2026 – Septiembre 2026",
        summary:
            "Atendí y realicé seguimiento de incidencias técnicas en servicios de telecomunicaciones para clientes empresariales.",
        highlights: [
            "Diagnóstico de fallas de conectividad e infraestructura de red.",
            "Coordinación con proveedores y terceros para la resolución de incidencias."
        ]
    }
];

function Experience() {
    return (
        <section className="experience" id="experience">
            <div className="experience-container">
                <div className="section-header">
                    <span className="section-tag">Experiencia</span>
                    <h2 className="section-title">Experiencia profesional</h2>
                    <p>
                        Experiencia aplicada en desarrollo de sistemas empresariales
                        y atención técnica de servicios de telecomunicaciones.
                    </p>
                </div>

                <motion.div
                    className="experience-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {experiences.map((experience) => (
                        <motion.article
                            className="experience-card"
                            variants={fadeUp}
                            key={experience.company}
                        >
                            <div className="experience-heading">
                                <div>
                                    <span className="experience-company">
                                        {experience.company}
                                    </span>
                                    <h3>{experience.role}</h3>
                                </div>
                                <time>{experience.period}</time>
                            </div>

                            <p>{experience.summary}</p>

                            <ul>
                                {experience.highlights.map((highlight) => (
                                    <li key={highlight}>{highlight}</li>
                                ))}
                            </ul>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default Experience;
