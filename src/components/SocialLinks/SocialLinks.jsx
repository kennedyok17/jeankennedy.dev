import "./SocialLinks.css";

import {
    FaGithub,
    FaLinkedin,
    FaFilePdf,
} from "react-icons/fa";

import {
    MdEmail
} from "react-icons/md";

import { toast } from "sonner";

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText("jean@jeankennedy.dev");
    toast.success("Correo copiado");
  } catch {
    toast.error("No se pudo copiar el correo");
  }
};

function SocialLinks() {

    return (

        <div className="social-links">

            <a
                href="https://github.com/kennedyok17"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub de Jean Kennedy"
            >
                <FaGithub />
            </a>

            <a
                href="https://www.linkedin.com/in/kennedyook17/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn de Jean Kennedy"
            >
                <FaLinkedin />
            </a>

            <button
                type="button"
                onClick={copyEmail}
                aria-label="Copiar correo"
            >
                <MdEmail />
            </button>

            <a
                href="/cv/V4_Jean_Kennedy.pdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ver CV"
            >
                <FaFilePdf />
            </a>

        </div>

    );

}

export default SocialLinks;
