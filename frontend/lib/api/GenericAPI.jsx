import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:5000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const generateCoverLetter = async (data) => {
  try {
    const response = await apiClient.post("/generate-cover-letter", data);
    return response.data;
  } catch (error) {
    console.error("Error generating cover letter:", error);
    throw error;
  }
};

export const generateEmail = async (data) => {
  try {
    const response = await apiClient.post("/generate-mail", data);
    return response.data;
  } catch (error) {
    console.error("Error generating mail:", error);
    throw error;
  }
};
