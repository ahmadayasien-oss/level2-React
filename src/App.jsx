

import './App.css'
import { useState } from "react";

function App() {
  const [fieled, setFieled] = useState("front end");
const [year, setYear] = useState("3");
const [count, setCount] = useState(0);
  return (
    <>
     
      <h2>My field is {fieled}</h2>
        <button onClick={() => setFieled("back end")}>change fieled</button>
       <br/><br/>
      
      <h2>My experiance year is  {year}</h2>
        <button onClick={() => setYear("5")}>change year</button>
        <br/><br/>
         <button onClick={() => setCount(count +1)}>counter is {count}</button>
     
    </>
  )
}

export default App
