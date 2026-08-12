import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Home from './Home'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { WatchlistContext } from '../context/WatchlistContext'



const Detail = () => {
  const { id } = useParams()
  const [animeDetail, setAnimeDetail] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { watchlist, addToWatchlist, removeFromWatchlist } = useContext(WatchlistContext)
  const isInWatchlist = animeDetail && watchlist.some((anime) => anime.mal_id === animeDetail.mal_id)
  

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`https://api.jikan.moe/v4/anime/${id}`)
        const result = await response.json()

        if (!result.data) {
          throw new Error("No data received")
        }

        setAnimeDetail(result.data)
      } catch (err) {
        setError("Failed to fetch anime details.")
      } finally {
        setLoading(false)
      }
    }

    fetchDetail()
  }, [id])

  return (
    <div>
      
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className='flex flex-col md:flex-row m-10'>

          <div className='w-full md:w-2/5 flex flex-col justify-center items-center bg-gray-800 rounded-lg p-6'>
            <h1 className='text-3xl text-white'>{animeDetail.titles.find(item => item.type === "English")?.title}</h1>
            <br />

            <img src={animeDetail.images.jpg.large_image_url} alt={animeDetail.title} className='rounded-md w-full max-w-sm' />
            
          </div>


          <div className='w-full md:w-3/5 flex flex-col md:mr-28 mt-4 md:ml-4 text-white'>


            
            <p>{animeDetail.synopsis}</p>
            

            <br />

            <p>Rank: {animeDetail.rank}</p>
            <p>Popularity: {animeDetail.popularity}</p>
            <p>Duration: {animeDetail.duration}</p>
            <p>Type: {animeDetail.type}</p>
            <p>Source: {animeDetail.source}</p>
            <p>Scored by: {animeDetail.scored_by}</p>
            <p>Favorites: {animeDetail.favorites}</p>
            <p>Japanese title: {animeDetail.title_japanese}</p>
            <p>Score: {animeDetail.score}</p>
            <p>Episodes: {animeDetail.episodes}</p>
            <p>Status: {animeDetail.status}</p>
            <p>Genres: {animeDetail.genres.map( genre=> genre.name).join(", ")}</p>
            <br />
            {isInWatchlist ? (
              
              <button onClick={() => removeFromWatchlist(animeDetail.mal_id)} className='bg-blue-800 text-white rounded-lg'>✓ In Watchlist</button>) : 

              (<button onClick={() => addToWatchlist(animeDetail)} className='bg-blue-500 text-white rounded-lg'>+ Add to Watchlist</button>)
              
            }
            
            
          </div>
          
        </div>
      
      )}

      {/* <button onClick={() => navigate(-1)} className='bg-white'>← Back</button> */}

      <div className='font-bold text-white flex flex-col m-12'>

        {animeDetail?.trailer?.embed_url && (
          <iframe
            src={animeDetail.trailer.embed_url}
            title="Anime Trailer"
            frameBorder="0"
            className='w-full h-96 md:w-[600px]'
          ></iframe>
        )}
      </div>
        

      
    </div> 
  )
}

export default Detail