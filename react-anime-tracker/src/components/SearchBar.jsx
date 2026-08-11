const SearchBar = ({ searchTerm, setsearchTerm, handleSearch }) => {
  return (
    <form onSubmit={handleSearch} className="m-5 flex flex-row justify-center items-center gap-3" >
      <input className=" bg-gray-800 text-center rounded-lg w-84 hover:bg-gray-700"
        type="text"
        value={searchTerm}
        onChange={(e) => setsearchTerm(e.target.value)}
        placeholder="Search anime..."
      />
      <button type="submit" className="bg-blue-700 rounded-md text-white w-20 cursor-pointer" > Search </button>
    </form>
  )
}

export default SearchBar