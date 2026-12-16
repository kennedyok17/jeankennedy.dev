import { motion } from "framer-motion";
import { FaArrowDown, FaDownload, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

import "./Hero.css";
import { fadeUp, staggerContainer } from "../../animations";
import { professionalAreas, siteConfig } from "../../data/portfolio";

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-grid" aria-hidden="true" />
            <div className="hero-orb hero-orb--one" aria-hidden="true" />
            <div className="hero-orb hero-orb--two" aria-hidden="true" />

            <motion.div className="hero-container" variants={staggerContainer} initial="hidden" animate="show">
                <motion.div className="hero-intro" variants={fadeUp}>
                    {siteConfig.availableForWork && (
                        <span className="availability"><i aria-hidden="true" /> Disponible para nuevas oportunidades</span>
                    )}
                    <h1>Hola, soy <span>Jean Kennedy.</span></h1>
                    <p className="hero-role">Desarrollo de Software <b>/</b> Redes y Telecomunicaciones <b>/</b> Análisis de Datos</p>
                    <p className="hero-description">Estudiante de Ingeniería de Sistemas e Informática, con experiencia en desarrollo de aplicaciones web empresariales y soporte técnico de telecomunicaciones. Interesado en construir soluciones tecnológicas que optimicen procesos y resuelvan problemas reales, complementando mi formación con conocimientos académicos en análisis de datos.</p>

                    <div className="hero-buttons">
                        <a href="#projects" className="btn-primary">Explorar proyectos</a>
                        <a href={siteConfig.cvPath} download={siteConfig.cvDownloadName} className="btn-secondary"><FaDownload /> Descargar CV</a>
                        <a href="#contact" className="btn-ghost">Contactarme</a>
                    </div>

                    <div className="hero-social" aria-label="Enlaces profesionales">
                        <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub de Jean Kennedy"><FaGithub /></a>
                        <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Jean Kennedy"><FaLinkedin /></a>
                        <a href={`mailto:${siteConfig.email}`} aria-label="Enviar correo a Jean Kennedy"><FaEnvelope /></a>
                    </div>
                </motion.div>

                <motion.div className="hero-expertise" variants={staggerContainer}>
                    {professionalAreas.map((area, index) => {
                        const Icon = area.icon;
                        return (
                            <motion.article className="hero-area" variants={fadeUp} key={area.title}>
                                <span className="hero-area-number">0{index + 1}</span>
                                <Icon aria-hidden="true" />
                                <h2>{area.title}</h2>
                                <p>{area.description}</p>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </motion.div>

            <a className="scroll-cue" href="#about" aria-label="Continuar a la sección Sobre mí">
                <span>Descubrir</span><FaArrowDown aria-hidden="true" />
            </a>
        </section>
    );
}

export default Hero;
