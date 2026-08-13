import Logo from "./Logo";
import styles from "./Nav.module.css";
import logo from "./assets/logo.png";
import logoHover from "./assets/logo-hover.png";
import moon from "./assets/moon.jpg";
import sun from "./assets/sun.png";

function Nav() {
  return (
    <nav className={styles.nav}>
      <Logo src={logo} hoverSrc={logoHover} alt="lydiah.dev" />
      <ul className={styles.navList}>
        <li>
          <img src={moon} alt="moon" className={styles.themeIcon} />
        </li>
        <li>
          <a href="#projects" className={styles.navLink}>
            Projects
          </a>
        </li>
        <li>
          <a href="#contact" className={styles.navLink}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
