import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";

import "./About.css";
import { fadeUp } from "../../animations";

function About() {
    return (
        <motion.section
            className="about"
            id="about"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once:true }}
        >

            <div className="about-container">

                <div className="about-left">

                    <span className="section-tag">
                        Sobre mí
                    </span>

                    <h2 className="section-title">
                        Perfil profesional
                    </h2>

                    <p>
                        Combino experiencia en desarrollo de software empresarial
                        y soporte de telecomunicaciones. He participado en el ciclo
                        de construcción de aplicaciones web, desde el análisis y
                        diseño hasta su implementación, y en la atención de
                        incidencias de conectividad para clientes empresariales.
                    </p>

                    <div className="about-cv-buttons">


                        <a
                            href="/cv/V4_Jean_Kennedy.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                        >
                            Ver CV
                        </a>

                        <a
                            href="/cv/V4_Jean_Kennedy.pdf"
                            download="Jean_Kennedy_CV_V4.pdf"
                            className="btn-primary"
                        >
                            Descargar CV
                        </a>



                    </div>

                </div>

                <div className="about-right">

                    <div className="info-card">

                        <h3>Formación académica</h3>

                        <ul className="info-list">

                            <li>Estudiante de Ingeniería de Sistemas e Informática</li>
                            <li>Orientación al desarrollo de software y redes</li>

                        </ul>

                    </div>

                    <div className="info-card">

                        <h3>Ubicación</h3>

                        <p><FaMapMarkerAlt />Lima - Perú</p>

                    </div>

                    <div className="info-card">

                        <h3>Enfoque profesional</h3>

                        <p>Aplicaciones empresariales • Telecomunicaciones</p>

                    </div>

                </div>

            </div>

        </motion.section>
    );
}

export default About;
