function Search({handleText, text}) {
  return (
    <div className="d-inline-flex justify-content-center align-items-center w-100 p-4">
      <div className="input-group mb-2 w-50">
        <div className="input-group-prepend">
          <span className="input-group-text" id="basic-addon1">
            Search
          </span>
        </div>
        <input
          type="text"
          value={text}
          onChange={handleText}
          className="form-control search-bar"
        />
      </div>
    </div>
  );
}

export default Search;
