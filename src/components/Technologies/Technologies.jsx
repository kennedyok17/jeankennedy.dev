import { motion } from "framer-motion";
import {
    FaChartBar,
    FaCode,
    FaDatabase,
    FaLaptopCode,
    FaNetworkWired,
    FaServer,
    FaTools
} from "react-icons/fa";

import "./Technologies.css";
import { fadeUp, staggerContainer } from "../../animations";

const techCategories = [
    {
        category: "Programación",
        icon: FaCode,
        items: ["Java", "JavaScript", "SQL", "VBA básico"]
    },
    {
        category: "Frontend",
        icon: FaLaptopCode,
        items: ["HTML5", "CSS3", "JavaScript", "Thymeleaf", "React"]
    },
    {
        category: "Backend",
        icon: FaServer,
        items: ["Java", "Spring Boot", "Spring Security"]
    },
    {
        category: "Bases de datos",
        icon: FaDatabase,
        items: ["MySQL", "SQL Server", "MongoDB"]
    },
    {
        category: "Herramientas",
        icon: FaTools,
        items: ["Git", "GitHub", "Visual Studio", "Visual Studio Code"]
    },
    {
        category: "Ofimática y datos",
        icon: FaChartBar,
        items: [
            "Excel intermedio",
            "Fórmulas y tablas dinámicas",
            "Macros VBA",
            "Word",
            "PowerPoint",
            "Power BI básico"
        ]
    },
    {
        category: "Redes y telecomunicaciones",
        icon: FaNetworkWired,
        items: [
            "Diagnóstico de conectividad",
            "Atención de incidencias empresariales"
        ]
    }
];

function Technologies() {
    return (
        <section className="technologies" id="technologies">
            <div className="tech-container">
                <div className="section-header">
                    <span className="section-tag">Tecnologías</span>
                    <h2 className="section-title">Conocimientos técnicos</h2>
                    <p>
                        Tecnologías y herramientas que he utilizado en desarrollo,
                        análisis de datos y soporte de telecomunicaciones.
                    </p>
                </div>

                <motion.div
                    className="tech-grid"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {techCategories.map((group) => {
                        const Icon = group.icon;

                        return (
                            <motion.article
                                className="tech-card"
                                variants={fadeUp}
                                key={group.category}
                            >
                                <div className="tech-card-heading">
                                    <div className="tech-icon" aria-hidden="true">
                                        <Icon />
                                    </div>
                                    <h3>{group.category}</h3>
                                </div>

                                <ul className="tech-list">
                                    {group.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </motion.article>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

export default Technologies;
