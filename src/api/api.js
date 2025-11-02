import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // harus sama persis dengan backend
});

export default api;
