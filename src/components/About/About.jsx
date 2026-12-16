import { motion } from "framer-motion";
import { FaDownload, FaEye } from "react-icons/fa";

import "./About.css";
import { fadeUp, staggerContainer } from "../../animations";
import { aboutCards, siteConfig } from "../../data/portfolio";

function About() {
    return (
        <section className="about section-shell" id="about">
            <div className="section-heading section-heading--left">
                <h2 className="section-title">Mi perfil profesional</h2>
            </div>

            <motion.div className="about-bento" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
                <motion.article className="about-story bento-card" variants={fadeUp}>
                    <span className="bento-index">01 / Perfil</span>
                    <p>Estudiante de Ingeniería de Sistemas e Informática en la UCH, próximo al octavo ciclo.</p>
                    <p>Experiencia en análisis, desarrollo e implementación de sistemas web empresariales con Java, Spring Boot y MySQL, además de soporte técnico y telecomunicaciones.</p>
                    <p>Formación complementaria en Python, Big Data, análisis de datos y Power BI. Destaco por mi capacidad de análisis, resolución de problemas y aprendizaje continuo.</p>
                    <div className="about-actions">
                        <a href={siteConfig.cvPath} target="_blank" rel="noreferrer" className="btn-secondary"><FaEye /> Visualizar CV</a>
                        <a href={siteConfig.cvPath} download={siteConfig.cvDownloadName} className="btn-primary"><FaDownload /> Descargar CV</a>
                    </div>
                </motion.article>

                {aboutCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <motion.article className={`about-card about-card--${card.id} bento-card`} variants={fadeUp} key={card.id}>
                            <div className="about-card-heading">
                                <span className="about-card-icon"><Icon aria-hidden="true" /></span>
                                <span className="bento-index">0{index + 2}</span>
                            </div>
                            <h3>{card.title}</h3>
                            <ul>{card.items.map((item) => <li key={item}>{item}</li>)}</ul>
                        </motion.article>
                    );
                })}
            </motion.div>
        </section>
    );
}

export default About;
