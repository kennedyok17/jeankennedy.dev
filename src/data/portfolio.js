import {
    FaChartLine,
    FaCode,
    FaDatabase,
    FaFileExcel,
    FaFilePowerpoint,
    FaFileWord,
    FaGraduationCap,
    FaJava,
    FaLaptopCode,
    FaMapMarkerAlt,
    FaNetworkWired,
    FaServer,
    FaTools
} from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi";
import {
    SiCisco,
    SiCss,
    SiGit,
    SiGithub,
    SiHtml5,
    SiJavascript,
    SiMongodb,
    SiMysql,
    SiNumpy,
    SiPandas,
    SiPython,
    SiReact,
    SiScikitlearn,
    SiSpringboot,
    SiSpringsecurity,
    SiThymeleaf
} from "react-icons/si";

import erpLogin from "../assets/images/SistemaERP/login.png";

export const technologyIcons = {
    Java: FaJava,
    JavaScript: SiJavascript,
    SQL: FaDatabase,
    "Python — básico": SiPython,
    HTML5: SiHtml5,
    CSS3: SiCss,
    "React — proyectos personales": SiReact,
    "Spring Boot": SiSpringboot,
    "Spring Security": SiSpringsecurity,
    Thymeleaf: SiThymeleaf,
    MySQL: SiMysql,
    "Microsoft SQL Server": FaDatabase,
    MongoDB: SiMongodb,
    Git: SiGit,
    GitHub: SiGithub,
    "Visual Studio": FaCode,
    "Visual Studio Code": FaCode,
    Python: SiPython,
    Pandas: SiPandas,
    NumPy: SiNumpy,
    "Scikit-learn": SiScikitlearn,
    Excel: FaFileExcel,
    "Power BI básico": FaChartLine,
    Word: FaFileWord,
    PowerPoint: FaFilePowerpoint,
    "Cisco Packet Tracer": SiCisco
};

export const siteConfig = {
    name: "Jean Kennedy Ortiz Velasquez",
    siteUrl: "https://www.jeankennedy.dev/",
    email: "jean@jeankennedy.dev",
    phoneDisplay: "+51 920 863 068",
    github: "https://github.com/kennedyok17",
    linkedin: "https://www.linkedin.com/in/jeankennedydev/",
    whatsapp: "https://wa.me/51920863068",
    cvPath: "/cv/CV-Jean%20Kennedy%20Ortiz.pdf",
    cvDownloadName: "CV-Jean-Kennedy-Ortiz.pdf",
    availableForWork: true
};

export const navigation = [
    { label: "Inicio", href: "#home" },
    { label: "Sobre mí", href: "#about" },
    { label: "Experiencia", href: "#experience" },
    { label: "Tecnologías", href: "#technologies" },
    { label: "Proyectos", href: "#projects" },
    { label: "Certificados", href: "#certificates" },
    { label: "Contacto", href: "#contact" }
];

export const professionalAreas = [
    {
        title: "Desarrollo de software",
        description: "Java, Spring Boot, aplicaciones web y bases de datos.",
        icon: FaCode
    },
    {
        title: "Redes y soporte TI",
        description: "Telecomunicaciones, fibra óptica y diagnóstico de incidencias.",
        icon: FaNetworkWired
    },
    {
        title: "Análisis de datos",
        description: "Formación académica en Python, SQL, Big Data y Power BI.",
        icon: FaChartLine
    }
];

export const aboutCards = [
    {
        id: "education",
        title: "Formación académica",
        icon: FaGraduationCap,
        items: [
            "Ingeniería de Sistemas e Informática",
            "Universidad de Ciencias y Humanidades (UCH)",
            "Formación universitaria en curso",
            "Próximo a iniciar el 8.º ciclo"
        ]
    },
    {
        id: "experience",
        title: "Experiencia profesional",
        icon: FaLaptopCode,
        items: [
            "Desarrollo de software empresarial",
            "Soporte técnico de campo",
            "Redes y telecomunicaciones",
            "Resorcorp y Level7 S.A.C."
        ]
    },
    {
        id: "location",
        title: "Ubicación",
        icon: FaMapMarkerAlt,
        items: ["Lima, Perú", "Oportunidades presenciales, híbridas y remotas"]
    },
    {
        id: "focus",
        title: "Enfoque profesional",
        icon: FaNetworkWired,
        items: ["Desarrollo de software", "Soporte TI", "Bases de datos", "Análisis de datos"]
    },
    {
        id: "learning",
        title: "Aprendizaje continuo",
        icon: HiOutlineLightBulb,
        items: [
            "Backend y Full Stack",
            "Integración y automatización",
            "IA aplicada al desarrollo",
            "Business Intelligence e infraestructura"
        ]
    }
];

export const experiences = [
    {
        id: "level7",
        company: "LEVEL7 S.A.C.",
        role: "Técnico PINT de Telecomunicaciones",
        period: "Agosto 2026 – Septiembre 2026",
        location: "Lima, Perú",
        modality: "Presencial y trabajo en campo",
        type: "Experiencia profesional",
        description: "Soporte técnico en campo para clientes empresariales, orientado al diagnóstico, atención y resolución de incidencias de conectividad e infraestructura de telecomunicaciones.",
        responsibilities: [
            "Atención y seguimiento de incidencias técnicas en servicios de telecomunicaciones para clientes empresariales.",
            "Diagnóstico y resolución de fallas de conectividad e infraestructura de redes mediante intervenciones técnicas en campo.",
            "Medición y verificación de potencia óptica mediante Power Meter.",
            "Mantenimiento y reemplazo de routers, switches, firewalls y ONT.",
            "Reemplazo de módulos SFP, jumpers de fibra óptica y cableado de red.",
            "Ejecución de pruebas de conectividad y verificación del funcionamiento de los equipos intervenidos.",
            "Coordinación con proveedores y personal técnico para restablecer servicios."
        ],
        technologies: ["Fibra óptica", "Power Meter", "SFP", "Routers", "Switches", "Firewalls", "ONT", "Cableado de red"]
    },
    {
        id: "resorcorp",
        company: "CORPORACIÓN DE RESORTES S.A.C. — RESORCORP",
        role: "Practicante de Desarrollo de Software",
        period: "Marzo 2026 – Julio 2026",
        location: "Lima, Perú",
        modality: "Prácticas profesionales",
        type: "Desarrollo de software",
        description: "Participé en el análisis, diseño, desarrollo e implementación de un sistema web empresarial para la gestión de inventarios y despacho, actualmente utilizado por la empresa.",
        responsibilities: [
            "Desarrollo con Java, Spring Boot, Thymeleaf, HTML, CSS, JavaScript y MySQL.",
            "Implementación de módulos de productos, clientes e inventarios.",
            "Desarrollo de ingresos, salidas y guías de despacho.",
            "Control de stock y trazabilidad mediante Kardex.",
            "Diseño e integración de la base de datos y módulos del sistema.",
            "Elaboración de requerimientos funcionales y ejecución de pruebas."
        ],
        technologies: ["Java", "Spring Boot", "Thymeleaf", "HTML", "CSS", "JavaScript", "MySQL"],
        projectHref: "#projects"
    }
];

export const technologyFilters = ["Todas", "Desarrollo", "Datos", "Redes y soporte", "Herramientas"];

export const technologyCategories = [
    { title: "Programación", icon: FaCode, filter: "Desarrollo", context: "Experiencia y formación", items: ["Java", "JavaScript", "SQL", "Python — básico"] },
    { title: "Frontend", icon: FaLaptopCode, filter: "Desarrollo", context: "Experiencia y proyectos personales", items: ["HTML5", "CSS3", "JavaScript", "Thymeleaf", "React — proyectos personales"] },
    { title: "Backend", icon: FaServer, filter: "Desarrollo", context: "Experiencia profesional", items: ["Java", "Spring Boot", "Spring Security"] },
    { title: "Bases de datos", icon: FaDatabase, filter: "Desarrollo", context: "Experiencia y formación", items: ["MySQL", "Microsoft SQL Server", "MongoDB"] },
    { title: "Herramientas de desarrollo", icon: FaTools, filter: "Herramientas", context: "Uso práctico", items: ["Git", "GitHub", "Visual Studio", "Visual Studio Code"] },
    { title: "Big Data y análisis de datos", icon: FaChartLine, filter: "Datos", context: "Conocimientos académicos", items: ["Python", "Pandas", "NumPy", "Scikit-learn", "Procesamiento de datos", "Modelos de regresión", "Visualización"] },
    { title: "Ofimática y Business Intelligence", icon: FaChartLine, filter: "Datos", context: "Formación y uso práctico", items: ["Excel", "Fórmulas", "Tablas dinámicas", "Macros y VBA básicos", "Power BI básico", "Word", "PowerPoint"] },
    { title: "Redes y telecomunicaciones", icon: FaNetworkWired, filter: "Redes y soporte", context: "Experiencia y formación", items: ["Diagnóstico de conectividad", "Infraestructura de redes", "Routers", "Switches", "Firewalls", "ONT", "Cisco Packet Tracer"] },
    { title: "Fibra óptica y soporte técnico", icon: FaNetworkWired, filter: "Redes y soporte", context: "Experiencia profesional", items: ["Power Meter", "Módulos SFP", "Jumpers de fibra óptica", "Cableado de red", "Atención de incidencias", "Pruebas de conectividad", "Soporte en campo"] }
];

export const projects = [
    {
        id: "resorcorp-inventory",
        name: "Sistema de gestión de inventarios y despacho — Resorcorp",
        shortName: "Sistema ERP — Resorcorp",
        category: "Proyecto empresarial",
        status: "Implementado",
        date: "2026",
        public: true,
        shortDescription: "Sistema web empresarial para centralizar inventarios, productos, clientes, movimientos y guías de despacho.",
        description: "Sistema web empresarial desarrollado para optimizar la gestión de inventarios y los procesos de despacho de Corporación de Resortes S.A.C. La aplicación centraliza productos, clientes, movimientos de inventario y guías de despacho, incorporando control de stock y trazabilidad mediante Kardex.",
        context: "La empresa requería organizar en un solo entorno la información operativa vinculada con inventarios y despacho.",
        objective: "Diseñar e implementar una solución web que facilitara el registro, consulta y trazabilidad de la operación.",
        participation: "Participé en el levantamiento de requerimientos, diseño, desarrollo, integración de base de datos y pruebas funcionales del sistema.",
        technologies: ["Java", "Spring Boot", "Thymeleaf", "HTML", "CSS", "JavaScript", "MySQL"],
        features: ["Gestión de productos", "Gestión de clientes", "Control de inventarios", "Ingresos y salidas", "Guías de despacho", "Control de stock", "Kardex", "Pruebas funcionales"],
        architecture: ["Usuario", "Interfaz web", "Aplicación Java / Spring Boot", "Base de datos MySQL"],
        cover: erpLogin,
        gallery: [
            { label: "Acceso al sistema", src: erpLogin }
        ],
    }
];

export const certificates = [
    {
        id: "resorcorp-practices",
        name: "Certificado de prácticas profesionales",
        issuer: "Corporación de Resortes S.A.C. — Resorcorp",
        date: "22 de junio de 2026",
        description: "Documento que acredita mi participación en actividades de análisis, desarrollo e implementación de sistemas informáticos internos, además del diseño, gestión, implementación y configuración de bases de datos.",
        publicFile: "/cv/Certificado-Resorcorp%20S.A.C%20-%20Ortiz.pdf"
    }
];
