import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.logo}>
          BD<span>.</span>
        </span>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Bhanu Dadhich. Built with React &amp;
          Vite.
        </p>
        <div className={styles.links}>
          <a
            href="https://github.com/bhanudadhich"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/bhanu-dadhich-8b461428b/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:bhanudadhich107@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
}
