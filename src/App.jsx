import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { format } from "date-fns";

function App() {
  const [count, setCount] = useState(0)

  const currentTime = format(new Date(), "yyyy-MM-dd'T'HH:mm:ss.SSS")

  console.log("Sending Current Time.");
  console.log(currentTime);

  return (

    <div className="clock-container">
      <h1>Current Date and Time</h1>
      <p> { currentTime }</p>
    </div>
  )
}

export default App
