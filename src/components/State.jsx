import React, { useState } from 'react';

const State = () => {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("blue");
  const [display, setDisplay] = useState("block"); 
 
  const [visibleSection, setVisibleSection] = useState("green");

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleRedChange = () => {
    if (color === "blue") {
      setColor("red");
    }
  };

  const div = {
    backgroundColor: "orange",
    marginTop: "25px",
    padding: "50px",
  };

  const Increment = {
    backgroundColor: "green",
    padding: "15px 35px",
    borderRadius: "10px",
    border: "none",
    color: "white",
    fontSize: "20px",
    marginRight: "50px",
    fontWeight: "600",
  };

  const Decrement = {
    backgroundColor: "blue",
    padding: "15px 35px",
    borderRadius: "10px",
    border: "none",
    color: "white",
    fontSize: "20px",
    fontWeight: "600",
    marginRight: "30px",
  };

  return (
    <>
      {/* Counter Section */}
      <div style={div}>
        <h1>{count}</h1>
        <button style={Increment} onClick={handleIncrement}>
          Increment
        </button>
        <button style={Decrement} onClick={handleDecrement}>
          Decrement
        </button>
      </div>

      {/* Color Toggle Section */}
      <div>
        <div
          className="color-container"
          style={{ background: color, padding: "50px", margin: "25px auto" }}
        ></div>
        <button style={Decrement} onClick={handleRedChange}>
          Red
        </button>
        <button
          style={{ backgroundColor: color }}
          onClick={() => setColor("blue")}
        >
          Blue
        </button>
        <button style={Decrement} onClick={() => setColor("green")}>
          Green
        </button>
      </div>

      {/* Show / Hide Section */}
      <div>
        <div
          className="box"
          style={{
            background: "orange",
            padding: "200px",
            margin: "25px auto",
            width: "300px",
            display: display,
          }}
        ></div>
        <div style={{ textAlign: "center" }}>
          <button
            style={{
              color: "black",
              borderRadius: "7px",
              background: "none",
              padding: "10px 15px",
              fontSize: "20px",
              textAlign: "center",
              marginRight: "40px",
            }}
            onClick={() => setDisplay("none")}
          >
            Hide
          </button>
          <button
            style={{
              color: "black",
              borderRadius: "7px",
              background: "none",
              padding: "10px 15px",
              fontSize: "20px",
              textAlign: "center",
              marginRight: "40px",
            }}
            onClick={() => setDisplay("block")}
          >
            Show
          </button>
        </div>
      </div>

      {/* Section Toggle (Green, Yellow, Blue) */}
      <div
        style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
      >
        {visibleSection === "green" && (
          <div className="green">
            <p>Green. This is the green section.</p>
          </div>
        )}

        {visibleSection === "yellow" && (
          <div className="yellow">
            <p>Yellow. This is the yellow section.</p>
          </div>
        )}

        {visibleSection === "blue" && (
          <div className="blue">
            <p>Blue. This is the blue section.</p>
          </div>
        )}

        <div style={{ marginTop: "20px" }}>
          <button style={{padding: "7px 15px", fontSize : "20px", marginLeft: "20px", background : "none", border: "1px solid black", borderRadius: "7px"}} onClick={() => setVisibleSection("green")}>Green</button>
          <button style={{padding: "7px 15px", fontSize : "20px", marginLeft: "20px", background : "none", border: "1px solid black", borderRadius: "7px"}} onClick={() => setVisibleSection("yellow")}>Yellow</button>
          <button style={{padding: "7px 15px", fontSize : "20px", marginLeft: "20px", background : "none", border: "1px solid black", borderRadius: "7px"}} onClick={() => setVisibleSection("blue")}>Blue</button>
        </div>
      </div>
    </>
  );
};

export default State;
