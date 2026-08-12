import React from "react";
import { Link } from "react-router-dom";
import { WatchlistContext } from "../context/WatchlistContext";
import { useContext } from "react";

const AnimeCard = ({ anime, showRemovebutton }) => {

  const {removeFromWatchlist} = useContext(WatchlistContext)

  return (
    <div className="bg-gray-800 rounded-md flex flex-col hover:bg-gray-700" >
        <Link to={`/anime/${anime.mal_id}`}>

      
        <div className="m-5">
          <img
            className="rounded-md"
            src={anime.images.jpg.image_url}
            alt={anime.title}
          />
          <h3 className="font-bold text-xl">
            {anime.titles.find((item) => item.type === "English")?.title || anime.title}
          </h3>
          <br />
          <p>Score: {anime.score}</p>
          <br />
          <p>Rating: {anime.rating}</p>
        </div>
        </Link>
        <br />
        
        {showRemovebutton && (
        <button onClick={() => removeFromWatchlist(anime.mal_id)} className="bg-blue-700 rounded-md text-white font-bold hover:bg-blue-500 mt-auto">
          Remove
        </button>
      )}
      
    </div>
  );
};

export default AnimeCard;
