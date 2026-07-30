import React, { use, useEffect } from 'react'
import './App.css'
import { getPosts } from './api/postapi'
import { Posts } from './components/Posts'

function App() {
  return (
    <section className='Main'>
      <h1 className="app-title">Cats</h1>
      <Posts />
    </section>
  )
}

export default App