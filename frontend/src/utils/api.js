import axios from 'axios';

// Set base URL
const api = axios.create({
  baseURL: 'http://localhost:4000' // Replace with your actual base URL
});


export default api