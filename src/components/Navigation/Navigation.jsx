import styles from "./Navigation.module.css";

const Navigation = () => {
  return (
    <nav className={`${styles.navigation} container`}>
      <div className={styles.logo}>
        <img src="/logo.png" alt="Do Some Coding Logo" />
      </div>
    </nav>
  );
};

export default Navigation;
