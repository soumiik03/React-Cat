import React, { use, useEffect } from 'react'
import './App.css'
import { getPosts } from './api/postapi'
import { Posts } from './components/Posts'

function App() {
  return (
    <section className='Main'>
      <Posts />
    </section>
  )
}

export default App