import { Condition } from "./Condition";
import UseEfffect from "./UseEfffect";

const Map = () => {

    const data = ["david", "chisom", "goodluck", "ebuka", "mamud", "Havilah"]

    const dataTwo = [ 
        {
            firstName : "Havilah",
            age : "13",
            address : "Teddy Ikeloha"
        },
        {
            firstName : "Ayanfe",
            age : "11",
            address : "Teddy Ikeloha"
        },
        {
            firstName : "Havilah", 
            age : "13",
            address : "Teddy Ikeloha"
        },
    ];

    const handleClick = (name)=>{
        alert(`${name} has clicked the button` )
    }

    const handleAlert  = (firstName)=>{
        alert(`${firstName} has clicked the button` )
    }

    const positive = "My name is Havilah";

    // const negative = ("no it isn't");


    const name = "Havilah";



  return (
    <>
        {
            data.map((name, index)=>{
                return (
                    <div key={index}>
                        <h1>
                            {name} is my favourite classmate
                        </h1>
                        <button className='Alert-button' onClick={()=>handleClick(name)}>Alert</button>
                        <h1>
                            {/* My name is {name} */}
                        </h1>
                    </div>
                    
                )
            })
        }

      {
            dataTwo.map((item, index) => (
        <div key={index}>
            <p>Name: {item.firstName}</p>
            <p>Age: {item.age}</p>
            <p>Address: {item.address}</p>
            <button className='Alert-button' onClick={()=>handleAlert(item.firstName)}>Alert</button>

            <hr/>
        </div>
))    }

{
    name === "Havilah" && positive

}
        {/* {positive} */}

        <br />
        <br />
        {
            name === "Havilah" ? <Condition/> : <UseEfffect/>
        }


    </>
  )
}

export default Map 
