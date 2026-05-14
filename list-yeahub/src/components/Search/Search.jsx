import searchIcon from "../../assets/search-icon.svg";
import styles from "./Search.module.scss";

function Search({ keywords, setKeywords }) {

  return (
    <div className={styles.searchContainer}>
      <img src={searchIcon} alt="кнопка поиска" />
      <input
        className={styles.searchInput}
        value={keywords}
        onChange={(e) => setKeywords(e.target.value)}
        type="text"
        placeholder="Введите запрос…"
      />
    </div>
  );
}

export default Search;
