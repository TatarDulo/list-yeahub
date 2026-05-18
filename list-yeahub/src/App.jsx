import "./App.scss";
import FilterBar from "./components/FilterBar/FilterBar";
import Header from "./components/Header/Header";
import QuestionList from "./components/QuestionList/QuestionList";
import Footer from "./components/Footer/Footer";
import { rating } from "./data/rating";
import { useQuestions } from "./hooks/useQuestions";
import { useSpecializations } from "./hooks/useSpecializations";
import { useSkills } from "./hooks/useSkills";
import { useFilters } from "./hooks/useFilters";

function App() {
  const {
    filters,
    specializationFilter,
    skillFilter,
    complexityFilter,
    ratingFilter,
    currentPage,
    setCurrentPage,
    currentPageName,
    activeComplexity,
    activeSkill,
    activeSpecializations,
    activeRating,
    complexity,
    keywords,
    setKeywords,
    openFilterBar,
    toggleOpenFilterBar
  } = useFilters();

  const { loading, questions, totalPages } = useQuestions(filters);
  const specializations = useSpecializations();
  const skills = useSkills(filters)

  // функция отвечающая за установку значений при клике на категорию
  function handleFilter(type, id, title, item) {
    switch (type) {
      case "specialization":
        specializationFilter(id, title);
        break;

      case "skill":
        skillFilter(id);
        break;

      case "complexity":
        complexityFilter(id);
        break;

      case "rating":
        ratingFilter(id, item);
        break;
    }
  }

  return (
    <div className="content">
      <Header />
      <main>
        <section>
          <div className="container">
            <div className={"hero"}>
              <QuestionList
                questions={questions}
                loading={loading}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
                questionsTitlte={currentPageName}
                toggleOpenFilterBar={toggleOpenFilterBar}
              />

              <FilterBar
                specializations={specializations}
                skills={skills}
                handleFilter={handleFilter}
                activeSkill={activeSkill}
                activeSpecializations={activeSpecializations}
                openFilterBar={openFilterBar}
                toggleOpenFilterBar={toggleOpenFilterBar}
                keywords={keywords}
                setKeywords={setKeywords}
                complexity={complexity}
                activeComplexity={activeComplexity}
                rating={rating}
                activeRating={activeRating}
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;