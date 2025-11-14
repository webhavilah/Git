import React, { useState } from 'react'
import movies from '../consumables/movie'
import { useEffect } from 'react'

const Movie = () => {
  const [movie, setMovie] = useState(movies)

  const remove = (id) => {
    const response = movie.filter((film) => film.id !== id)
    setMovie(response)
  }
  const clearAll = () => {
    setMovie([])
  }
  const fetchAll = () => {
    setMovie(movies)
  }
  useEffect(() => {
    setMovie([])
  }, [])

  const genre = (genre) => {
    const newMovie = movie.filter((movie) => movie.genre.toLowerCase() === genre.toLowerCase())
    setMovie(newMovie)
  }

  const category = (category) => {
    const newMovie = movie.filter((movie) => movie.category.toLowerCase() === category.toLowerCase())
    setMovie(newMovie)
  }
  return (
    <>
      {/* <h1 className='text-4xl font-semibold text-teal-400'>Movies </h1> */}
      <h1 className='text-4xl font-semibold text-zinc-100 text-center'>We have {movie.length} {movie.length === 1 ? 'movie' : 'movies'} available </h1>
      <div className="genres flex justify-center gap-9 my-7">
        <div className="genre">
          <button onClick={() => genre("action")} className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold' >Action</button>
        </div>
        <div className="genre">
          <button onClick={() => genre("drama")} className='bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-semibold'>Drama</button>
        </div>
        <div className="genre">
          <button onClick={() => genre("adventure")} className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold'>Adventure</button>
        </div>
        <div className="genre">
          <button onClick={() => genre("romance")} className='bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg font-semibold'>Romance</button>
        </div>
        <div className="genre">
          <button onClick={() => genre("crime")} className='bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold'>Crime</button>
        </div>
      </div>

      <div className="categories flex justify-center gap-9 my-7">
        <div className="categories">
          <button onClick={() => category("hollywood")} className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold' >Bollyhood</button>
        </div>
        <div className="categories">
          <button onClick={() => category("bollywood")} className='bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-semibold'>Hollyhood</button>
        </div>
      </div>

      <div className="mt-5 space-x-3 text-center">
        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold " onClick={clearAll}>
          Clear All
        </button>
        <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-lg font-semibold" onClick={fetchAll}>
          Fetch All
        </button>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {
          movie.map((res, id) => {
            return (
              <div key={id}>
                <img src={res.imgUrl} alt={`${res.movieName}'s image`} style={{ width: "250px" }} />
                <h2 className='text-sky-400 text-2xl font-semibold sm:text-3xl'>{res.movieName}</h2>
                <p className='text-gray-200'><b>Genre :</b>  {res.genre}</p>
                <p><b>Category : </b>{res.category}</p>
                <button className=' mt-3 text-white bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg' onClick={() => remove(res.id)}>
                  Remove from list
                </button>
              </div>
            )
          })
        }
      </div>

    </>
  )
}

export default Movie