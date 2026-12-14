import api from "./client"

export function getBeers() {
  return api.get("/beers").then(response => response.data)
}

export function getBeer(id) {
  return api.get(`/beers/${id}`).then(response => response.data)
}

export function createBeer(beer) {
  return api.post("/beers/new", beer).then(response => response.data)
}

export function getRandomBeer() {
  return api.get("/beers/random").then(response => response.data)
}

export function getSearch(query) {
  return api.get(`/beers/search?q=${query}`).then(response => response.data)
}