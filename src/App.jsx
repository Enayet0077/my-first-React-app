import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import counter from './counter';
import Counter from './counter'
import Batsman from './batsman'


function App() {
  return (
    <> 
      <h1>Vite + react</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      <h3>Hello enayet</h3>
      <Person></Person>
    </>
       
  ) 
}

function Person(){

  return(
    <p>i am person</p>
  )
}

export default App
