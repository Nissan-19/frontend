import React from 'react'
import { useEffect } from 'react'
import { useRef } from 'react'
import { useState } from 'react'

const App = () => {

  const [name, setName] = useState("")

  function handleNameChange(event){
    setName(event.target.value)
  }

  const renderCountref = useRef(0)

  useEffect(()=>{
    renderCountref.current = renderCountref.current +1
  })

  return (
    <div>
      <h1>Render Count</h1>
      <input 
        type="text" 
        placeholder='Enter your name'
        value={name}
        onChange={handleNameChange}
      />
      <h2>The component was rendered {renderCountref.current} times</h2>
    </div>
  )
}

export default App