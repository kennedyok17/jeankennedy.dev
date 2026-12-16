import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { MdVerified } from "react-icons/md";

import "./Navbar.css";
import logo from "../../assets/logos/logo-jk.png";
import { navigation } from "../../data/portfolio";
import useTheme from "../../hooks/useTheme";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 24);
        const sections = [...document.querySelectorAll("main section[id]")];
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) setActiveSection(visible.target.id);
            },
            { rootMargin: "-25% 0px -60%", threshold: [0.1, 0.35] }
        );

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        sections.forEach((section) => observer.observe(section));

        return () => {
            window.removeEventListener("scroll", handleScroll);
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return undefined;
        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [menuOpen]);

    return (
        <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
            <div className="navbar-container">
                <a href="#home" className="logo" onClick={() => setMenuOpen(false)} aria-label="Jean Kennedy, volver al inicio">
                    <img src={logo} alt="" width="52" height="52" />
                    <span className="logo-copy">
                        <strong>Jean Kennedy <MdVerified className="logo-badge" aria-hidden="true" /></strong>
                    </span>
                </a>

                <nav id="primary-navigation" aria-label="Navegación principal" className={menuOpen ? "nav-links nav-links--open" : "nav-links"}>
                    {navigation.map((item) => {
                        const sectionId = item.href.slice(1);
                        return (
                            <a
                                href={item.href}
                                className={activeSection === sectionId ? "active" : ""}
                                aria-current={activeSection === sectionId ? "location" : undefined}
                                onClick={() => setMenuOpen(false)}
                                key={item.href}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                <div className="navbar-actions">
                    <ThemeToggle theme={theme} onToggle={toggleTheme} />
                    <button
                        type="button"
                        className="menu-button"
                        onClick={() => setMenuOpen((open) => !open)}
                        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={menuOpen}
                        aria-controls="primary-navigation"
                    >
                        {menuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Navbar;
