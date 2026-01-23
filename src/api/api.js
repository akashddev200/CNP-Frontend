import axios from "axios";

const API = axios.create({
  baseURL: "https://campus-news-n99n.onrender.com/api",
});

export default API;
