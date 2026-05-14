import "./App.scss";
import FilterBar from "./components/FilterBar/FilterBar";
import Header from "./components/Header/Header";
import QuestionList from "./components/QuestionList/QuestionList";
import Footer from "./components/Footer/Footer";
import { useEffect, useState } from "react";
import { getQuestionsInfo, getSkills, getSpecializations } from "./api/api";
import useToggle from "./hooks/useToggle";
import useDebouce from "./hooks/useDebouce";
import { rating } from "./data/rating";

function App() {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [specializations, setSpecializations] = useState([]);
  const [selectedSpecializations, setSelectedSpecializations] =
    useState("BASE");
  const [skills, setSkills] = useState([]);
  const [selectedSkill, setSelectedSkill] = useState("ALL");
  const [totalPages, setTotalPages] = useState(1);
  const [activeSkill, setActiveSkill] = useState([]);
  const [activeSpecializations, setActiveSpecializations] = useState(11);
  const [currentPageName, setCurrentPageName] = useState(
    "React Frontend Developer ",
  );
  const [openFilterBar, toggleOpenFilterBar] = useToggle(false);
  const [keywords, setKeywords] = useState("");
  const [complexity, setComplexity] = useState("ALL");
  const [currentRating, setCurrentRating] = useState("ALL");
  const [activeRating, setActiveRating] = useState(null);
  const [activeComplexity, setActiveComplexity] = useState(null);
  const debouncedKeywords = useDebouce(keywords, 1200);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        // query параметры
        const response = await getQuestionsInfo({
          page_number: currentPage,
          specializationId:
            selectedSpecializations === "BASE" ? 11 : selectedSpecializations,
          skills: selectedSkill === "ALL" ? null : selectedSkill,
          keywords: debouncedKeywords,
          complexity: complexity === "ALL" ? null : complexity,
          rating: currentRating === "ALL" ? null : currentRating,
        });
        // ложим список вопрсов в setQuestions и устанавливаем максимальное кол-во page
        const total = response.total;
        const limit = response.limit;
        setQuestions(response.data);
        setTotalPages(Math.ceil(total / limit));
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [
    currentPage,
    selectedSpecializations,
    selectedSkill,
    debouncedKeywords,
    complexity,
    currentRating,
  ]);

  useEffect(() => {
    const fetchSpecializations = async () => {
      try {
        const response = await getSpecializations();
        // id название Specialization
        const specializationsArray = response.data.map((e) => ({
          title: e.title,
          id: e.id,
        }));
        setSpecializations([...specializationsArray]);
      } catch (error) {
        console.log(error);
      }
    };

    fetchSpecializations();
  }, []);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await getSkills({
          specializations:
            selectedSpecializations === "BASE" ? 11 : selectedSpecializations,
        });
        // id название и картинка Skills
        const skillsArray = response.data.map((e) => ({
          title: e.title,
          id: e.id,
          image: e.imageSrc,
        }));
        setSkills([...skillsArray]);
      } catch (error) {
        console.log(error);
      }
    };

    fetchSkills();
  }, [selectedSpecializations]);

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

  function specializationFilter(id, title) {
    if (activeSpecializations === id) {
      setSelectedSpecializations("BASE"); // по умолчанию стоит ID 11 React Frontend Developer
      setActiveSpecializations(11); // при повторном клике фокус будет на React Frontend Developer
      setCurrentPageName("React Frontend Developer");
    } else {
      setSelectedSpecializations(id);
      setActiveSpecializations(id);
      setCurrentPageName(title);
    }
  }

  function skillFilter(id) {
    if (activeSkill === id) {
      setSelectedSkill("ALL");
      setActiveSkill(null);
    } else {
      setSelectedSkill(id);
      setActiveSkill(id);
    }
  }

  function complexityFilter(id) {
    const complexityId = Number(id);

    if (activeComplexity === complexityId) {
      setComplexity("ALL");
      setActiveComplexity(null);
    } else {
      setComplexity(complexityId);
      setActiveComplexity(complexityId);
    }
  }

  function ratingFilter(id, item) {
    const ratingId = Number(id);

    if (activeRating === ratingId) {
      setCurrentRating("ALL");
      setActiveRating(null);
    } else {
      setCurrentRating(item.value);
      setActiveRating(ratingId);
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
