import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import "./Technologies.css";
import { fadeUp, staggerContainer } from "../../animations";
import { technologyCategories, technologyFilters, technologyIcons } from "../../data/portfolio";

function Technologies() {
    const [activeFilter, setActiveFilter] = useState("Todas");
    const visibleCategories = activeFilter === "Todas"
        ? technologyCategories
        : technologyCategories.filter((category) => category.filter === activeFilter);

    return (
        <section className="technologies section-shell" id="technologies">
            <div className="section-heading">
                <span className="section-tag">Stack técnico</span>
                <h2 className="section-title">Tecnologías y conocimientos técnicos</h2>
                <p>Herramientas y tecnologías utilizadas durante mi experiencia profesional, formación académica y desarrollo de proyectos personales.</p>
            </div>

            <div className="tech-filters" aria-label="Filtrar tecnologías">
                {technologyFilters.map((filter) => (
                    <button type="button" className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} key={filter}>{filter}</button>
                ))}
            </div>

            <motion.div className="tech-grid" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, amount: .08 }} layout>
                <AnimatePresence mode="popLayout">
                    {visibleCategories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <motion.article className="tech-card surface-card" variants={fadeUp} initial="hidden" animate="show" exit={{ opacity: 0, scale: .96 }} layout key={category.title}>
                                <div className="tech-card-heading">
                                    <span className="tech-icon"><Icon aria-hidden="true" /></span>
                                    <div><h3>{category.title}</h3><p>{category.context}</p></div>
                                </div>
                                <ul className="tech-list">
                                    {category.items.map((item) => {
                                        const Icon = technologyIcons[item];
                                        return <li key={item} title={item}>{Icon && <Icon aria-hidden="true" />}<span>{item}</span></li>;
                                    })}
                                </ul>
                            </motion.article>
                        );
                    })}
                </AnimatePresence>
            </motion.div>
        </section>
    );
}

export default Technologies;
