import { useState } from 'react'
import './App.css'

import { HEXToRGB } from './components/HEXToRGB'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HEXToRGB />
    </>
  )
}

export default App
