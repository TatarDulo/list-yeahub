import { useEffect, useState } from "react";
import { getSpecializations } from "../api/api";

export function useSpecializations() {
  const [specializations, setSpecializations] = useState([]);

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

  return specializations
}
