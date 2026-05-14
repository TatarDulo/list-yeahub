import styles from "./Category.module.scss";
import useToggle from "../../hooks/useToggle";

function Category({ title, content, handleFilter, type, activeItems }) {
  const [isOpen, toggleIsOpen] = useToggle(false);

  const visibleContent = isOpen ? content : content.slice(0, 5); // Open ? весь список : только 5 элементов
  const showToggleButton = content.length > 5; // рендерим кнопку "Скрыть/Подробнее" только тогда когда content больше 5

  return (
    <div>
      <h4 className={styles.categoryTitle}>{title}</h4>

      <ul className={styles.categoryList}>
        {visibleContent.map((item, index) => (
          <li className={styles.categoryElement} key={item.id ?? index}>
            <button
              className={
                activeItems === (item.id ?? item)
                  ? `${styles.categoryItem} ${styles.categoryItemActive}`
                  : styles.categoryItem
              }
              onClick={() =>
                handleFilter(type, item.id ?? item, item.title ?? item, item)
              }
            >
              {/* Не понял почему изоображение не грузится хотя URL вроде правильный */}
              {item.image && (
                <img src={item.image} />
              )}
              {typeof item === 'object' ? item.title : item}
            </button>
          </li>
        ))}
      </ul>

      {showToggleButton && (
        <button className={styles.categoryButton} onClick={toggleIsOpen}>
          {isOpen ? "Скрыть" : "Подробнее"}
        </button>
      )}
    </div>
  );
}

export default Category;
