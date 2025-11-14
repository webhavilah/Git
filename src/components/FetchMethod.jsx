import React, { useState, useEffect } from 'react'

const FetchMethod = () => {
  const [data, setData] = useState([]);
  const [cat, setCat] = useState("");
  const [catFacts, setCatFacts] = useState([]);
  const [page, setPage] = useState(1);

  //  useEffect runs ONCE when the component loads
  // but we don’t auto-fetch anymore
  useEffect(() => {

  }, []);

  // Fetch random users
  const fetchData = async () => {
    const apiUrl = await fetch('https://randomuser.me/api/?results=5')
    const response = await apiUrl.json()
    setData(response.results)
    console.log(response)
  } 

  // Fetch single cat fact   
  const catFact = async () => {
    const apiUrl = await fetch('https://catfact.ninja/fact')
    const response = await apiUrl.json()
    setCat(response.fact)
    setCatFacts([]) // clear five facts if showing
  }

  // Fetch five cat facts (new each time)
  const fiveCatFacts = async () => {
    const apiUrl = await fetch(`https://catfact.ninja/facts?limit=5&page=${page}`)
    const response = await apiUrl.json()
    setCatFacts(response.data.map(item => item.fact))
    setCat("") // clear single fact
    setPage(prev => prev + 1)
  }

  return (
    <div>
      <button onClick={fetchData}>Fetch Users</button>
      {data.map((person, index) => (
        <div key={index}>
          <h1>{person.name.title} {person.name.first} {person.name.last}</h1>
          <p>{person.location.street.number} {person.location.street.name}</p>
          <img src={person.picture.large} alt="" />
        </div>
      ))}

      <button onClick={catFact}>One Cat Fact</button>
      <button onClick={fiveCatFacts}>Five Cat Facts</button>

      {cat && <p>{cat}</p>}

      {catFacts.length > 0 && (
        <ul>
          {catFacts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default FetchMethod
