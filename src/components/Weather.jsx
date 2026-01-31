import { useState, react, useEffect } from 'react'

const Weather = () => {
    const [weather, setWeather] = useState([])
    const [main, setMain] = useState("")
    const apiKey = "2bf68fa0e89b5f183223919cb0226464"
    const cityName = "lagos"
    const limit = 5

    const fetchWeather = async () => {
        // const apiUrl = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=London`)

        const apiUrl = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`)
        const response = await apiUrl.json();
        setWeather(response.weather)
        console.log(response)

        setMain(response.main)
        console.log(response.main)
    }
    useEffect(() => {
        fetchWeather()
    }, [])

    const celcius = weather
        ? (main.temp - 273.15).toFixed(1)
        : null;
    return (
        <div>

            {weather && weather?.map((location, idx) => {
                return (
                    <div key={idx}>
                        {location.description} <br />
                        {location.main}
                        {location.temp}
                    </div>
                )
            })}

            <p className='flex justify-between w-40'>
                The Weather is{weather && <p> {celcius} °C</p>}
            </p>

        </div>
    )
}

export default Weather