import React, { useRef } from 'react'

const App = () => {
  const inputRef =  useRef(null)

  function handleFoucsInput(){
    inputRef.current.focus()
  }
  return (
    <div>

    <h1>Focus Input with useRef </h1>

    <input 
      type="text" 
      placeholder='Enter your name'
      ref={inputRef}
    
    />

    <button onClick={handleFoucsInput}>
      Focus Input
    </button>
    </div>
  )
}

export default App