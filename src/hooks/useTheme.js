import { useCallback, useState } from "react";

const getInitialTheme = () => document.documentElement.dataset.theme || "dark";

export default function useTheme() {
    const [theme, setTheme] = useState(getInitialTheme);

    const toggleTheme = useCallback(() => {
        setTheme((currentTheme) => {
            const nextTheme = currentTheme === "dark" ? "light" : "dark";
            document.documentElement.dataset.theme = nextTheme;
            document.querySelector('meta[name="theme-color"]')?.setAttribute(
                "content",
                nextTheme === "dark" ? "#0B1117" : "#F4F8F8"
            );
            try {
                localStorage.setItem("portfolio-theme", nextTheme);
            } catch {
                document.documentElement.dataset.theme = nextTheme;
            }
            return nextTheme;
        });
    }, []);

    return { theme, toggleTheme };
}
