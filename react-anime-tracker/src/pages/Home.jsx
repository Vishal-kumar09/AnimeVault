import { useState, useEffect, } from "react";
import SearchBar from "../components/SearchBar";
import AnimeCard from "../components/Animecard";
import { Link, useNavigate } from 'react-router-dom'
import { Navigate } from "react-router-dom";


const Home = () => {
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setsearchTerm] = useState("");
  const navigate = useNavigate()

  const fetchAnime = async (url) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url);
      const result = await response.json();

      if (!result.data) {
        throw new Error("No data received");
      }

      setAnimeList(result.data);
    } catch (err) {
      setError("Failed to fetch anime, please try again.");
      setAnimeList([]);
    } finally {
      setLoading(false);
    }
  };

  

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/search?q=${searchTerm}`)
  }

  useEffect(() => {
    fetchAnime("https://api.jikan.moe/v4/top/anime");
  }, []);

  return (
    <div>
      <SearchBar
        searchTerm={searchTerm}
        setsearchTerm={setsearchTerm}
        handleSearch={handleSearch}
      />

      {loading ? (
        <p>Loading....</p>
      ) : error ? (
        
        <p> Failed to fetch anime, please try again.</p>

      ) : (
        <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 m-5" >
          {animeList.map((anime) => (
            <AnimeCard anime={anime} key={anime.mal_id} />
          ))}
        </div>
        
      )}
    </div>
    
  );
  
};

export default Home;
