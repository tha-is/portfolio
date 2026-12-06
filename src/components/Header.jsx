import imagemHeader from '../assets/header_icon.png';
import './HeaderBio.css';

const Header = () => {
    const headerInfo = {
        descricao: "Olá, sou a Thais. Analista de dados com foco em BI e automação em Python, e interesse em desenvolvimento front-end. Pós-graduanda em IA e Aprendizado de Máquina pela PUC Minas."
    };

    return (
        <header className="intro d-flex align-items-center justify-content-center pt-2 pb-4">
                            <nav className="intro__links">
                    <a
                        href="https://github.com/tha-is"
                        aria-label="GitHub"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub"
                    >
                        <i className="bi bi-github text-light"></i>
                    </a>            
                    <a
                        href="https://www.linkedin.com/in/tha-is-costa/"
                        aria-label="LinkedIn"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="LinkedIn"                    >
                        <i className="bi bi-linkedin text-light"></i>
                    </a>
                    <a
                        href="#"
                        aria-label="Curriculo"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Curriculo"
                    >
                    <i class="bi bi-postcard-heart-fill text-light"></i>
                </a></nav>
            <img
                src={imagemHeader}
                className="intro__avatar"
                alt="Avatar da Thais"
            />

            <div className="intro__bubble">
                <p className="mb-2">{headerInfo.descricao}</p>

            </div>
        </header>

    );
};

export default Header;