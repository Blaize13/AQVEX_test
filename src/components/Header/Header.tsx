import logo from "../../assets/icons/logo.svg";
import styles from "./styles.module.scss";

const Header = () => {
  return (
    <div className={styles.header}>
      <img src={logo} alt="logo" />
    </div>
  );
};

export default Header;
