import axios from "axios";
//Axios Instance
const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL, //ex. localhost 5000:
  withCredentials: true,
});

export default api;
