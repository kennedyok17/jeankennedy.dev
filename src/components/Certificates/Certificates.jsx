import { motion } from "framer-motion";
import { FaCertificate, FaExternalLinkAlt, FaRegCalendarAlt } from "react-icons/fa";

import "./Certificates.css";
import { fadeUp } from "../../animations";
import { certificates } from "../../data/portfolio";

function Certificates() {
    return (
        <section className="certificates section-shell" id="certificates">
            <div className="section-heading section-heading--left certificates-heading">
                <span className="section-tag">Acreditaciones</span>
                <h2 className="section-title">Certificados y acreditaciones</h2>
                <p>Documentos que respaldan mi formación y experiencia profesional.</p>
            </div>

            <div className="certificates-list">
                {certificates.map((certificate) => (
                    <motion.article className="certificate-card surface-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} key={certificate.id}>
                        <div className="certificate-symbol" aria-hidden="true"><FaCertificate /></div>
                        <div className="certificate-content">
                            <p className="certificate-issuer">{certificate.issuer}</p>
                            <h3>{certificate.name}</h3>
                            <span className="certificate-date"><FaRegCalendarAlt /> Emitido el {certificate.date}</span>
                            <p>{certificate.description}</p>
                            {certificate.publicFile && (
                                <a className="certificate-link" href={certificate.publicFile} target="_blank" rel="noreferrer">
                                    Ver certificado <FaExternalLinkAlt aria-hidden="true" />
                                </a>
                            )}
                        </div>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}

export default Certificates;
