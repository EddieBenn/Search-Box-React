import axios from './axiosSetup';

export const searchUsers = async (query: string) => {
  try {
    const response = await axios.get('/users', {
      params: { search: query }
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};