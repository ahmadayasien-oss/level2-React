

// import './App.css';
import './theme.css';
import { useReducer } from 'react';
const initialScore = {field:"front end", year:3, count:0,
  theme: "light" }
const reducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_FIELD":
     
          return { ...state, field: action.newValue };
       
     case "CHANGE_YEAR":
     
          return { ...state, year: action.newValue };
           case "CHANGE_COUNT":
     
          return { ...state, count: action.newValue };
          case "CHANGE_THEME":
     
          return { ...state, theme: action.newValue };
    default:
      return state;
  }
};

function App() {
const [allData, dispatch] = useReducer(reducer,initialScore );

  return (
    <div className={`App  ${allData.theme}`}>
      <button style={{marginBottom:60}}
      // onClick={() => setColor(color== ""? "dark" : "")}
      onClick={() => dispatch({ type: "CHANGE_THEME", newValue: allData.theme== "light"? "dark" : "light" })}
      >
        Toggle Theme</button>
  <input type="checkbox" id="toggle_checkbox" onChange={() => {
    dispatch({ type: "CHANGE_THEME", newValue: allData.theme== "light"? "dark" : "light"})
  }} />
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
    onClick={() => dispatch({ type: "CHANGE_THEME", newValue: 5 })}
     >Light
     </button>
     <button className="dark" style={{marginRight:26}}
onClick={() => dispatch({ type: "CHANGE_THEME", newValue: "dark" })}  
   >Dark
     </button>
     <button className="gray" style={{marginRight:26}}
    onClick={() => dispatch({ type: "CHANGE_THEME", newValue: "gray" })}
     >Gray
     </button>
     <button className="pink" style={{marginRight:26}}
    onClick={() => dispatch({ type: "CHANGE_THEME", newValue: "pink" })}
     >Pink
     </button>
     </div>
      <h2>My field is {allData.field}</h2>
        <button onClick={() => dispatch({ type: "CHANGE_FIELD", newValue: "back end" })}>change fieled</button>
       <br/><br/>
      
      <h2>My experiance year is {allData.year} </h2>
        <button onClick={() => dispatch({ type: "CHANGE_YEAR", newValue: 5 })}>change year</button>
        <br/><br/>
         <button onClick={() => dispatch({ type: "CHANGE_COUNT", newValue: allData.count+1})}>counter is {allData.count}</button>
     
    </div>
  )
}

export default App
