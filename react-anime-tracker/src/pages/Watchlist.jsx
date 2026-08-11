import React from 'react'
import { useContext } from 'react'
import { WatchlistContext } from '../context/WatchlistContext'
import Animecard from '../components/Animecard' 




const Watchlist = (anime) => {
  
  const { watchlist, removeFromWatchlist } = useContext(WatchlistContext)

  return (
   <div>


      {watchlist.length === 0 ? (
        <p className='text-white text-3xl'>Your watchlist is empty. Start adding anime!</p>
      ) : (
        <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 m-5">
          {watchlist.map((anime) => (
          <Animecard anime={anime} key={anime.mal_id} showRemovebutton={true} />
          ))}
        </div>
)}
    </div>
  )
}

export default Watchlist
