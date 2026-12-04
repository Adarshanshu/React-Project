import { useState , useEffect} from 'react'


function App() {
  const [message, setMessage] = useState("")

  useEffect(()=>{
    fetch("http://localhost:8080/users")
    .then((res)=>res.json())
    .then((data)=> setMessage(data.message))
    .catch((err)=>console.log("some Error occured",err))
  })

  return (
    <>
      <h1>hello every one </h1>
      <h2> message --- {message}</h2>
    </>
  )
}

export default App
