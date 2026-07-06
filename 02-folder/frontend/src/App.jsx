import { useState, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
    axios.get('/api/jokes')
    .then((response) => {
      setJokes(response.data)
    })
    .catch((error) => {
      console.error('Error fetching jokes:', error)
    })
  })

  return (
    <>
      <h1> Hello There! </h1>
      <p> Jokes: {jokes.length}</p>

      {
        jokes.map((jokes,index) => (
          <div key={jokes.id}>
            <h3> {jokes.title} </h3>
            <h3> {jokes.content} </h3>
          </div>
        ))
      }
    </>
  )
}

export default App
