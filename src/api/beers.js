import api from "./client"

export function getBeers() {
  return api.get("/beers").then(response => response.data)
}