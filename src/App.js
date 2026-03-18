import React, { useState ,useEffect } from 'react';
import './App.css';

function App() {
  const [text,setText]=useState(' ');
  const [name,setName]=useState("Aman");
  function changeHandler(e){
    setText(e.target.value);
    console.log(text);
  }
  // variation 1 -> Every Rendering
  // useEffect(()=>{
  //   console.log("UI Rendering Done");
  // });
  // variation 2 -> First Render
  // useEffect(()=>{
  //   console.log("UI Rendering Done")
  // },[]);
  // variation -3 -> First Render + when dependecies changes
  // useEffect(()=>{
  //   console.log("Change observed")
  // },[text]);
  // variation[] -4 -> First Render + when dependecies changes
  // useEffect(()=>{
  //   console.log("Change observed")
  // },[name]);
  // variation 5 ->To handle unmounting of a component  
  useEffect(()=>{
    // add event listener
    console.log("Listener Added");//2
    return()=>{
      console.log("Listener Removed");
    }//1
  },[])
  // firstly the code whose in the return bracket will run then other code will run in the useeffect.
  return (
    <div className="App">
       {/* <div className="h-screen flex items-center justify-center bg-gray-100">
       <h1 className="text-4xl font-bold text-blue-600">
         React 18 + Tailwind CSS Working 🚀
       </h1>
     </div> */}
     <div >
      <label>Type Anything</label>
      <input className='' type='text' onChange={changeHandler}></input>
     </div>
    </div>
  );
}

export default App;
