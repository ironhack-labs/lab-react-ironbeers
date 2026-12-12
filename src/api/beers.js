import api from "./client"

export function getBeers() {
  return api.get("/beers").then(response => response.data)
}

export function getBeer(id) {
  return api.get(`/beers/${id}`).then(response => response.data)
}