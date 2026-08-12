import { createContext, useState } from "react";
import { useEffect } from "react";

const WatchlistContext = createContext();


const WatchlistProvider = ({ children }) => {
  

  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('watchlist')
    return saved ? JSON.parse(saved) ?? [] : []
      })

  useEffect(() => {

    localStorage.setItem('watchlist', JSON.stringify(watchlist))
    }, [watchlist])

  const addToWatchlist = (anime) => {
    setWatchlist([...watchlist, anime]);
  };

  const removeFromWatchlist = (id) => {
    setWatchlist(watchlist.filter((anime) => anime.mal_id !== id));
  };

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist }}>
      {children}
    </WatchlistContext.Provider>
  );
};

export { WatchlistContext };
export default WatchlistProvider;
