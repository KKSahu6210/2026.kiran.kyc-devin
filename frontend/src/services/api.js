import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

export const calculate = async (a, b, operation) => {
  const response = await axios.get(`${API_BASE_URL}/api/calculate`, {
    params: { a, b, operation },
  });
  return response.data;
};
