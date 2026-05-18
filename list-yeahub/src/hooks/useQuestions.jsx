import { useEffect, useState } from "react";
import { getQuestionsInfo } from "../api/api";

export function useQuestions(filters) {
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        // query параметры
        const response = await getQuestionsInfo({
          page_number: filters.currentPage,
          specializationId:
            filters.specialization === "BASE"
              ? 11
              : filters.specialization,
          skills:
            filters.skill === "ALL" ? null : filters.skill,
          keywords: filters.keywords,
          complexity: filters.complexity === "ALL" ? null : filters.complexity,
          rating:
            filters.rating === "ALL" ? null : filters.rating,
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
  }, [filters]);

  return { loading, questions, totalPages };
}
