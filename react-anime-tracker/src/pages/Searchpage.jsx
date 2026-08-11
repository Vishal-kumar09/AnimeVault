import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import AnimeCard from '../components/Animecard'




const Searchpage = () => {

  const [searchParams] = useSearchParams()
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [animeList, setAnimeList] = useState([]);

  const query = searchParams.get('q')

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


  useEffect(() => {
      fetchAnime(`https://api.jikan.moe/v4/anime?q=${query}`);
    }, [query]);


  return (
    <div>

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
  )
}

export default Searchpage
