

// import './App.css';
import './theme.css';
// import { useState } from "react";
const initialScore = {field:"front end", year:3, count:0,
  theme: "light" }
const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FIELD":
     
          return { ...state, field: action };
       
     
    default:
      return state;
  }
};

function App() {
const [allData, dispatch] = useReducer(reducer,initialScore );

  return (
    <div className={`App `}>
      <button style={{marginBottom:60}}
      // onClick={() => setColor(color== ""? "dark" : "")}
      >
        Toggle Theme</button>
  <input type="checkbox" id="toggle_checkbox" />
  <label htmlFor="toggle_checkbox">
    <div id="star">
      <div className="star" id="star-1">
        ★
      </div>
      <div className="star" id="star-2">
        ★
      </div>
    </div>
    <div id="moon" />
  </label>

    <div className="th">
     <button className="light" style={{marginRight:26}}
    //  onClick={() => setColor("light")}
     >Light
     </button>
     <button className="dark" style={{marginRight:26}}
    //  onClick={() => setColor("dark")}
     >Dark
     </button>
     <button className="gray" style={{marginRight:26}}
    //  onClick={() => setColor("gray")}
     >Gray
     </button>
     <button className="pink" style={{marginRight:26}}
    //  onClick={() => setColor("pink")}
     >Pink
     </button>
     </div>
      <h2>My field is {allData.field}</h2>
        <button onClick={() => dispatch({ type: "CHANGE_FIELD", newValue: back end })}>change fieled</button>
       <br/><br/>
      
      <h2>My experiance year is  </h2>
        {/* <button onClick={() => setYear("5")}>change year</button> */}
        <br/><br/>
         {/* <button onClick={() => setCount(count +1)}>counter is {count}</button> */}
     
    </div>
  )
}

export default App
