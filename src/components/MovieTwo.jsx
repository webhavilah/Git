import React, { useState } from 'react'
import data from '../consumables/movieTwo'

const MovieTwo = () => {
    const [movies, setMovies] = useState(data)

    const clear = () =>{
        setMovies([])
    }

    const fetch = () =>{
        setMovies(data)
    }

    const remove = (id)=>{
        const response = movies.filter((film) => film.id !== id)
        setMovies(response)
    } 

    const genre = (genre) =>{
        const newResponse = movies.filter((film) => film.genre.toLocaleLowerCase() === genre.toLocaleLowerCase())
        setMovies(newResponse)
    }

    const categories = (category) =>{
        const newResponse = movies.filter((film) => film.category.toLocaleLowerCase() === category.toLocaleLowerCase())
        setMovies(newResponse)
    }    
  return (
    <>
         <div className='flex justify-center'>
            <button onClick={clear} className='bg-red-500 px-4 py-1 hover:bg-red-600 text-white  rounded-lg font-semibold mr-7'>
                Clear All
            </button>
            <button onClick={fetch} className='bg-green-500 px-4 py-1 hover:bg-green-600 text-white  rounded-lg font-semibold'>
                Fetch All
            </button>
        </div>

        <div className="genres flex justify-evenly  w-170 mx-auto my-7">
            <button onClick={() => genre("action")} className='bg-amber-700  px-4 py-1 text-white  rounded-lg font-semibold'>
                Action
            </button>
            <button onClick={() => genre("comedy")} className='bg-green-500  px-4 py-1 text-white  rounded-lg font-semibold'>
                Comedy
            </button>
            <button onClick={() => genre("adventure")} className='bg-amber-500  px-4 py-1 text-white  rounded-lg font-semibold'>
                Adventure
            </button>
            <button onClick={() => genre("fantasy")} className='bg-purple-700  px-4 py-1 text-white  rounded-lg font-semibold'>
                Fantasy
            </button>
            <button onClick={() => genre("crime")} className='bg-black  px-4 py-1 text-white  rounded-lg font-semibold'>
                Crime
            </button>
            <button onClick={() => genre("thriller")} className='bg-blue-500  px-4 py-1 text-white  rounded-lg font-semibold'>
                Thriller
            </button>
        </div>


        <div className="flex justify-center  gap-6 mt-6">

            <button onClick={() => categories("hollywood")} className='bg-indigo-500 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:bg-indigo-600 transition'>
                Hollywood
            </button>

            <button onClick={() => categories("nollywood")} className='bg-pink-500 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:bg-pink-600 transition'>
                Nollywood
            </button>

        </div>


        <div className="grid grid-cols-5 gap-3 pl-4 ">

            {
                movies.map((para, id)=>{
                    return(
                        <div key={id}>
                            <img src={para.imgUrl} alt={`${para.movieName}'s image`} style={{width: "200px"}}/>
                            <h2 className='text-2xl font-bold text-blue-300'>{para.movieName}</h2>
                            <p><b className='text-blue-300'>Genre: </b>{para.genre}</p>
                            <p><b className='text-blue-300'>Category:</b> {para.category}</p>
                            <button className="bg-red-500 hover:bg-red-600 px-3 py-0.5 mt-3 rounded font-semibold" onClick={() => remove(para.id)}>
                                Remove
                            </button>
                        </div>
                    )
                })
            }

        </div>


    </>
  )
}

export default MovieTwo