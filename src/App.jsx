import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Drink } from './Components/Drink'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Drink/>
    </>
  )
}

export default App
