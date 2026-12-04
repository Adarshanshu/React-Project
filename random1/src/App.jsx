import { useState } from 'react'
import Footer from './assets/Componenets/Footer';
import Cards from './Cards';

function App() {
  const [count, setCount] = useState(0)
  const incCount = () =>{
    setCount(count + 1);
  }
  return (
    <>
    <p>{count}</p>
    <button onClick={incCount}>click me</button>
    <Footer/>
    <Cards name="Adarsh"
     image="https://images.unsplash.com/photo-1793579289351-022eaa816c29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
     price="100"
    />

    <Cards name="Adarsh"
     image="https://images.unsplash.com/photo-1672060104826-30cba6a75ce7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
     price="100"
    />
    <Cards name="Adarsh"
     image="https://images.unsplash.com/photo-1793579289351-022eaa816c29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
     price="100"
    />
    <Cards name="Adarsh"
     image="https://images.unsplash.com/photo-1793579289351-022eaa816c29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
     price="100" 
     /> 
    </>
      
  )
}

export default App
