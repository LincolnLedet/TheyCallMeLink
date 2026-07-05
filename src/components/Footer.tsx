import React from "react";
import styles from "./Footer.module.css";
import GitHubIcon from "../assets/githubIcon.svg";
import InstagramIcon from "../assets/InstagramIcon.svg";
import LinkedinIcon from "../assets/linkedinIcon.svg";

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.icons}>
                <a href="https://github.com/LincolnLedet" target="_blank" rel="noopener noreferrer">
                    <img src={GitHubIcon} alt="GitHub" className={styles.icon} />
                </a>
                <a href="https://www.instagram.com/lincolnledet/" target="_blank" rel="noopener noreferrer">
                    <img src={InstagramIcon} alt="Instagram" className={styles.icon} />
                </a>
                <a href="https://www.linkedin.com/in/lincoln-ledet/" target="_blank" rel="noopener noreferrer">
                    <img src={LinkedinIcon} alt="LinkedIn" className={styles.icon} />
                </a>
            </div>
            <p className={styles.copyright}>
                © {new Date().getFullYear()} Lincoln Ledet
            </p>
        </footer>
    )
};

export default Footer;
