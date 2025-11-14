import React, { useEffect, useState } from "react";
import axios from "axios";

const AssignmentThree = () => {
  const [people, setPeople] = useState([]);

  const userData = async (count) => {
    try {
      const res = await axios.get(`https://randomuser.me/api/?results=${count}`);
      setPeople(res.data.results);
      localStorage.setItem('users', JSON.stringify(res.data.results))
      // localStorage.clear()
    } catch (error) {
      console.log(error)
      const users =JSON.parse(localStorage.getItem('users'))
      setPeople(users)
    }
    
  }

  // useEffect(()=>{
  //   userData(10) 
  // },[])

  const removeUser = (email) => {
    setPeople(people.filter((person) => person.email !== email));
  };

  const clearAll = () => {
    setPeople([]);
  };
  return (
    <div>
      <h1>Random Users</h1>

      {
        people.map((user, index) => (
          <div key={index} style={{ margin: "10px" }}>
            <img src={user.picture.medium} alt={user.name.first} />
            <h3> {user.name.first} {user.name.last} </h3>
            <p>Age: {user.dob.age}</p>
            <button onClick={() => removeUser(user.email)}>Remove</button>
          </div>
        ))
      }

      <div style={{ marginTop: "20px" }}>
        <button onClick={clearAll}>Clear All</button>
        <button onClick={() => userData(10)} style={{ marginLeft: "10px" }}>
          Fetch Again
        </button>
      </div>
    </div>
  );
};

export default AssignmentThree;
