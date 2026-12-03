import axios from "axios";

const API = axios.create({
  baseURL: "https://smart-student-management-1-ezp9.onrender.com/api"
});

export default API;