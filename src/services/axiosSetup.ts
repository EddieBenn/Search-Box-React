import axios from 'axios';

const customAxios = axios.create({
  baseURL: 'http://localhost:3001', // Adjust the base URL as needed
  timeout: 5000, // Set a timeout for requests
});

export default customAxios;