import React, { useEffect, useRef, useState } from 'react'

const App = () => {
  const [count,setCount] = useState(0)
  const previousValue = useRef(null)

  useEffect(() => {
    previousValue.current = count
  }, [count])
  

  function handleCount(){
    setCount((previousCount)=>previousCount+1)
  }
  return (
    <div>
      <h1>Remember the Previous Count</h1>
      <h2>Count is: {count}</h2>
      <h2>Previous count is: {" "}
        {previousValue.current === null ? 
        "No previous value" : previousValue.current}
      </h2>

      <button 
        onClick={handleCount}>
          Increase count
      </button>

    </div>
  )
}

export default App