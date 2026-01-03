import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createPaste = (data) => API.post("/paste", data);
export const getPaste = (id) => API.get(`/paste/${id}`);
