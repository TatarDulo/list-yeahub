import { useEffect, useState } from "react";
import { getSkills } from "../api/api";

export function useSkills(filters) {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await getSkills({
          specializations:
            filters.selectedSpecializations === "BASE" ? 11 : filters.selectedSpecializations,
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
  }, [filters]);

  return skills
}