import styles from "./Button.module.scss";

function Button({ children, isLink = true, variant = "base" }) {
  const className = `${styles.button} ${styles[variant]}`;

  return isLink ? (
    <a href="#" className={className}>
      {children}
    </a>
  ) : (
    <button className={className}>{children}</button>
  );
}

export default Button;
