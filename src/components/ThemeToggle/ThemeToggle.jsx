import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";

import "./ThemeToggle.css";

function ThemeToggle({ theme, onToggle }) {
    const isDark = theme === "dark";

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={onToggle}
            aria-label={isDark ? "Activar tema claro" : "Activar tema oscuro"}
            title={isDark ? "Tema claro" : "Tema oscuro"}
        >
            {isDark ? <HiOutlineSun /> : <HiOutlineMoon />}
        </button>
    );
}

export default ThemeToggle;
