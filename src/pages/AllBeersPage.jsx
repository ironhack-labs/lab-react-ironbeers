import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Search from "../components/Search";
import { getBeers} from "../api/beers";



function AllBeersPage() {
  // Mock initial state, to be replaced by data from the API. Once you retrieve the list of beers from the Beers API store it in this state variable.
  const [beers, setBeers] = useState([]);
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [text, setText] = useState("")

  const query = (event) => {
    setText(...text, event.target.value)
    console.log(text)
  }

  const handleText = (e) => {
    setText(...text, e.target.value) 
    console.log(text)
  }

  useEffect(() => {
    setLoading(true)
    setError(null)
    getBeers()
      .then(data => setBeers(data))
      .catch(err => setError(err))
      .finally(() => setLoading(false))
  }, [])

    if(loading) {
      return(
        <p>Está cargando...</p>
      )
    }

    if(error){
      return(
        <p>{error.message}</p>
      )
    }

  // TASKS:
  // 1. Set up an effect hook to make a request to the Beers API and get a list with all the beers.
  // 2. Use axios to make a HTTP request.
  // 3. Use the response data from the Beers API to update the state variable.



  // The logic and the structure for the page showing the list of beers. You can leave this as it is for now.
  return (
    <>
      <Search query={handleText}/>

      <div className="d-inline-flex flex-wrap justify-content-center align-items-center w-100 p-4">
        {beers &&
          beers.map((beer) => {
            return (
              <div key={beer._id}>
                <Link to={"/beers/" + beer._id}>
                  <div className="card m-2 p-2 text-center" style={{ width: "24rem", height: "18rem" }}>
                    <div className="card-body">
                      <img
                        src={beer.image_url}
                        style={{ height: "6rem" }}
                        alt={"image of" + beer.name}
                      />
                      <h5 className="card-title text-truncate mt-2">{beer.name}</h5>
                      <h6 className="card-subtitle mb-3 text-muted">
                        <em>{beer.tagline}</em>
                      </h6>
                      <p className="card-text">
                        Created by: {beer.contributed_by}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
      </div>
    </>
  );
}

export default AllBeersPage;
