import React, { useRef, useState } from "react"

const App = () => {
  const [stateCount, setStateCount] = useState(0)
  const refCount = useRef(0)
  const [renderTrigger, setRenderTrigger] = useState(0)

  function handleIncreaseState() {
    setStateCount((previousStateCount) => previousStateCount + 1)
  }

  function handleIncreaseRef() {
    refCount.current = refCount.current + 1
    console.log("Ref Count:", refCount.current)
  }

  function handleForceRender() {
    setRenderTrigger((previousRenderTrigger) => previousRenderTrigger + 1)
  }

  return (
    <div>
      <h1>useState vs useRef</h1>

      <h2>State Count: {stateCount}</h2>
      <h2>Ref Count: {refCount.current}</h2>
      <h2>Render Trigger: {renderTrigger}</h2>

      <button onClick={handleIncreaseState}>Increase State Count</button>

      <button onClick={handleIncreaseRef}>Increase Ref Count</button>

      <button onClick={handleForceRender}>Force Re-render</button>
    </div>
  )
}

export default App