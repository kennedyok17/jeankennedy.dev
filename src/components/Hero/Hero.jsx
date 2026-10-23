import { motion } from "framer-motion";

import "./Hero.css";
import SocialLinks from "../SocialLinks/SocialLinks";
import { fadeLeft } from "../../animations";

function Hero() {
    return (
        <section className="hero" id="home">

            <div className="hero-light" aria-hidden="true"></div>
            <div className="hero-grid" aria-hidden="true"></div>

            <div className="hero-container">

                <motion.div
                    className="hero-left"
                    variants={fadeLeft}
                    initial="hidden"
                    animate="show"
                >

                    <p className="hero-tag">
                        Bienvenido a mi portafolio
                    </p>

                    <h1>
                        Hola, soy <span>Jean Kennedy</span>
                    </h1>

                    <h2>
                        Desarrollador de Software | Redes Informáticas
                    </h2>

                    <p className="hero-description">
                        Estudiante de Ingeniería de Sistemas e Informática, con
                        experiencia en el análisis, desarrollo e implementación de
                        aplicaciones web empresariales utilizando Java, Spring Boot
                        y MySQL. Cuento además con experiencia en telecomunicaciones,
                        atención de incidencias técnicas y diagnóstico de problemas
                        de conectividad en entornos empresariales.
                    </p>

                    <div className="hero-buttons">

                        <a href="#projects" className="btn-primary">
                            Ver proyectos
                        </a>

                        <a href="#contact" className="btn-secondary">
                            Contacto
                        </a>

                    </div>

                    <SocialLinks />

                </motion.div>

            </div>

        </section>
    );
}

export default Hero;
