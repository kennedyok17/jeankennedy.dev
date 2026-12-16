import { motion } from "framer-motion";
import { toast } from "sonner";
import { FaCopy, FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import "./Contact.css";
import { fadeUp, staggerContainer } from "../../animations";
import { siteConfig } from "../../data/portfolio";
import { copyText } from "../../utils/copyText";

const contactChannels = [
    { label: "LinkedIn", value: "jeankennedydev", href: siteConfig.linkedin, icon: FaLinkedin },
    { label: "GitHub", value: "kennedyok17", href: siteConfig.github, icon: FaGithub },
    { label: "WhatsApp", value: siteConfig.phoneDisplay, href: siteConfig.whatsapp, icon: FaWhatsapp }
];

async function copyContact(value, successMessage, errorMessage) {
    try {
        await copyText(value);
        toast.success(successMessage);
    } catch {
        toast.error(errorMessage);
    }
}

function Contact() {
    return (
        <section className="contact section-shell" id="contact">
            <motion.div className="contact-layout" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: .12 }}>
                <motion.div className="contact-intro" variants={fadeUp}>
                    <span className="section-tag">Contacto</span>
                    <h2 className="section-title">Hablemos de tecnología</h2>
                    <p>Estoy interesado en nuevas oportunidades profesionales, proyectos tecnológicos y colaboraciones en desarrollo de software, soporte TI, telecomunicaciones y análisis de datos.</p>
                    <p>Si tienes una propuesta o deseas conocer más sobre mi experiencia, no dudes en contactarme.</p>
                    <div className="contact-primary-actions">
                        <a className="btn-primary" href={`mailto:${siteConfig.email}`}><FaEnvelope /> Enviar correo</a>
                        <a className="btn-secondary" href={siteConfig.cvPath} download={siteConfig.cvDownloadName}><FaDownload /> Descargar CV</a>
                    </div>
                </motion.div>

                <motion.div className="contact-panel surface-card" variants={fadeUp}>
                    <p className="contact-name">{siteConfig.name}</p>
                    <button type="button" className="contact-email" onClick={() => copyContact(siteConfig.email, "Correo copiado", "No se pudo copiar el correo")}>
                        <span><FaEnvelope /><small>Correo profesional</small><strong>{siteConfig.email}</strong></span><FaCopy aria-hidden="true" />
                    </button>

                    <div className="contact-channels">
                        {contactChannels.map((channel) => {
                            const Icon = channel.icon;
                            return (
                                <a href={channel.href} target="_blank" rel="noreferrer" className="contact-channel" key={channel.label}>
                                    <Icon aria-hidden="true" /><span><small>{channel.label}</small><strong>{channel.value}</strong></span>
                                </a>
                            );
                        })}
                    </div>

                    <div className="phone-actions">
                        <button type="button" className="contact-email contact-phone" onClick={() => copyContact(siteConfig.phoneDisplay, "N\u00famero copiado", "No se pudo copiar el n\u00famero")}>
                            <span><FaPhoneAlt /><small>Llamar</small><strong>{siteConfig.phoneDisplay}</strong></span>
                            <FaCopy aria-hidden="true" />
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}

export default Contact;
