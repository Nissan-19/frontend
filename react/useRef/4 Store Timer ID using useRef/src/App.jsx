import React from 'react'
import { useRef } from 'react'
import { useState } from 'react'

const App = () => {
  const [seconds, setSeconds] = useState(0)

  const intervalRef = useRef(null)

  function handleStart(){

    if(intervalRef.current !== null){
      return
    }

    intervalRef.current = setInterval(() => {
      setSeconds((previousSeconds)=>previousSeconds+1)
    }, 1000)
  }

  function handleStop(){
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  function handleReset(){
    setSeconds(0)
  }

  return (
     <div>
      <h1>Timer with useRef</h1>

      <h2>Seconds: {seconds}</h2>

      <button onClick={handleStart}>Start</button>

      <button onClick={handleStop}>Stop</button>

      <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default App