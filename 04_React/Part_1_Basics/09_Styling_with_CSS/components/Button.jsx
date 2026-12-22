import styles from "./Button.module.css";

// CSS Modules automatically scope class names locally (e.g., Button_btn__x9a1)
// so styles never leak or collide with other components.
export default function Button({ label }) {
  return <button className={styles.btn}>{label}</button>;
}
