import styles from "./Logo.module.css";

function Logo({ src, hoverSrc, alt, width = 112, height = 56 }) {
  return (
    <a
      href="/"
      className={styles["logo-link"]}
      aria-label={alt}
      style={{ width, height }}
    >
      <img
        src={src}
        alt={alt}
        className={`${styles.logo} ${styles["logo--default"]}`}
      />
      <img
        src={hoverSrc}
        alt=""
        className={`${styles.logo} ${styles["logo--hover"]}`}
        aria-hidden="true"
      />
    </a>
  );
}

export default Logo;
