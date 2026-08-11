import React from 'react'
import SearchBar from './SearchBar'
import { useContext } from 'react'
import { WatchlistContext } from '../context/WatchlistContext'
import { Link } from 'react-router-dom'



const Navbar = ({ searchTerm, setsearchTerm, handleSearch }) => {

    const { watchlist } = useContext(WatchlistContext)

    

  return (
    <div className='bg-linear-to-r from-blue-900 to-sky-900 h-14 flex flex-row gap-10 text-black justify-between items-center'>

        <Link to="/">
            <h1 className='text-2xl text-blue-100 p-3 font-semibold hover:text-white'>AnimeVault</h1>
        </Link>

        
        

        <div className='mr-8 font-semibold bg-white/85 rounded-md hover:bg-white p-1'>
          <Link to="/watchlist"  >  Watchlist({watchlist.length}) </Link>

        </div>
    
        


    </div>
  )
}

export default Navbar
