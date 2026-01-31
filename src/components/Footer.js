import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-icons">
        <a href="https://www.linkedin.com/in/thamarai-kabilan/" target="_blank" rel="noreferrer">
          <FaLinkedin />
        </a>
        <a href="https://github.com/ThamaraiKabilan" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>
        <a href="mailto:thamaraikabilan712712@gmail.com">
          <FaEnvelope />
        </a>
      </div>

      <p className="footer-text">
        © {new Date().getFullYear()} Thamarai Kabilan. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
