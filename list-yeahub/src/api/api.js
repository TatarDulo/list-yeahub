import axios from "axios";

const BASE_URL = import.meta.env.VITE_YEAHUB_BASE_API_URL;
const API_KEY = import.meta.env.VITE_YEAHUB_API_KEY;

const apiInstance = axios.create({
  baseURL: BASE_URL,

  headers: {
    Authorization: `Bearer ${API_KEY}`,
    Accept: "application/json",
  },
});

export const getQuestionsInfo = async ({
  page_number = 1,
  page_size = 10,
  specializationId,
  skills,
  complexity,
  rating,
  keywords,
}) => {
  try {
    const response = await apiInstance.get("questions/public-questions", {
      params: {
        page: page_number,
        limit: page_size,
        specializationId,
        skills,
        complexity,
        rate: rating,
        title: keywords,
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getSpecializations = async () => {
  try {
    const response = await apiInstance.get("specializations");
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getSkills = async ({ specializations }) => {
  try {
    const response = await apiInstance.get("skills", {
      params: {
        specializations,
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
  }
};
