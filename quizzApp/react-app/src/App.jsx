import {useState} from "react";
import Hero from "./hero"
function App() {
  const[state,setstate]=  useState(0);
  const logged_in =false;
  return (
    <>
     <h1> kya be lodu </h1>
     {logged_in? <h1>welcome to the page</h1>:<h2>login to see page</h2>}
     <button onClick={()=> setstate(state+1)}> increase count = {state}</button>
     <button onClick={()=> setstate(state-1)}> increase count = {state}</button>
     <button onClick={()=> setstate(0)}> set countto zero = {state}</button>
   {state < 0 && <h1>you cannot go beyond zero</h1>}
   <Hero name="adarsh"/>
   <Hero name="ayush"/>
   <Hero name="aman"/>
   <Hero name="aditya"/>
   <Hero name="atul"/>
   <Hero name="aadhya"/>
    </>
  )
}

export default App
