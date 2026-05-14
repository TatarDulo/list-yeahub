import styles from "./Header.module.scss";
import logo from "../../assets/yeahub-desktop.svg";
import logoMobile from "../../assets/yeahub-mobile.svg";
import burger from "../../assets/burger.svg";
import arrowDown from "../../assets/arrow-down.svg";
import Button from "../Button/Button";
import useToggle from "../../hooks/useToggle";

function Header() {
  const [isOpen, toggleIsOpen] = useToggle(false);
  
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <a href="#">
              <picture>
                <source media="(max-width: 500px)" srcSet={logoMobile} />
                <img src={logo} alt="YeaHub logo" />
              </picture>
            </a>
            <nav className={styles.menu}>
              <button
                className={
                  isOpen
                    ? `${styles.menuButton} ${styles.menuButtonActive}`
                    : styles.menuButton
                }
                onClick={toggleIsOpen}
              >
                Подготовка
                <img src={arrowDown} alt="menu" />
              </button>
              <ul
                className={
                  isOpen ? `${styles.list} ${styles.listActive}` : styles.list
                }
              >
                <li className={styles.item}>
                  <a href="#" className={styles.link}>
                    База вопросов
                  </a>
                </li>
                <li className={styles.item}>
                  <a href="#" className={styles.link}>
                    Тренажёр
                  </a>
                </li>
                <li className={styles.item}>
                  <a href="#" className={styles.link}>
                    Материалы
                  </a>
                </li>
                <li className={styles.item}>
                  <a href="#" className={styles.link}>
                    Навыки (hh)
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className={styles.rigth}>
            <div className={styles.actions}>
              <Button variant="base">Вход</Button>
              <Button variant="fill">Регистрация</Button>
            </div>
            <div className={styles.actionMobile}>
              <button className={styles.burgerBtn}>
                <img src={burger} alt="burger menu" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
