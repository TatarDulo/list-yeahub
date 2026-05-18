import { useMemo, useState } from "react";
import useDebouce from "./useDebouce";
import useToggle from "./useToggle";

export function useFilters() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSpecializations, setSelectedSpecializations] =
    useState("BASE");
  const [activeSpecializations, setActiveSpecializations] = useState(11);
  const [selectedSkill, setSelectedSkill] = useState("ALL");
  const [keywords, setKeywords] = useState("");
  const debouncedKeywords = useDebouce(keywords, 1200);
  const [complexity, setComplexity] = useState("ALL");
  const [currentRating, setCurrentRating] = useState("ALL");
  const [currentPageName, setCurrentPageName] = useState(
    "React Frontend Developer ",
  );
  const [activeSkill, setActiveSkill] = useState([]);
  const [activeRating, setActiveRating] = useState(null);
  const [activeComplexity, setActiveComplexity] = useState(null);
  const [openFilterBar, toggleOpenFilterBar] = useToggle(false);

  const queryFilters = useMemo(() => {
    return {
      currentPage,
      specialization: selectedSpecializations,
      skill: selectedSkill,
      keywords: debouncedKeywords,
      complexity,
      rating: currentRating,
    };
  }, [
    currentPage,
    selectedSpecializations,
    selectedSkill,
    debouncedKeywords,
    complexity,
    currentRating,
  ]);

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

  return {
    filters: queryFilters,

    currentPage,
    currentPageName,
    setCurrentPage,

    specializationFilter,
    skillFilter,
    complexityFilter,
    ratingFilter,

    keywords,
    setKeywords,

    activeComplexity,
    activeSkill,
    activeSpecializations,
    activeRating,

    complexity,

    openFilterBar,
    toggleOpenFilterBar
  };
}