import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import counterStore from './stores/countStore'
import CountBox from './components/CountBox'

function App() {
  //const [count, setCount] = useState(0)

  const {count} = counterStore()
  return (
    <>
      <CountBox />
    </>
  )
}

export default App
