import axios from "axios";

const api = axios.create({
  baseURL: "https://beers-api.edu.ironhack.com/",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json"
  }
})

export default api