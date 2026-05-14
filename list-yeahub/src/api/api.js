import axios from "axios";

const BASE_URL = import.meta.env.VITE_YEAHUB_BASE_API_URL;
const API_KEY = import.meta.env.VITE_YEAHUB_API_KEY;

export const getQuestionsInfo = async ({page_number = 1, page_size = 10, specializationId, skills, complexity, rating, keywords}) => {
  try {
    const response = await axios.get(
      `${BASE_URL}questions/public-questions`,
      {
        params: {
          page: page_number,
          limit: page_size,
          specializationId,
          skills,
          complexity,
          rate: rating,
          title: keywords
        },
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          Accept: "application/json",
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getSpecializations = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}specializations`,
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          Accept: "application/json",
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getSkills = async ({specializations}) => {
  try {
    const response = await axios.get(
      `${BASE_URL}skills`,
      {
        params: {
          specializations
        },
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          Accept: "application/json",
        },
      },
    );
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

