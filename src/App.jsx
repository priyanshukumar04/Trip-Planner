import React from 'react'
import Hero from './components/custom/Hero'
import Header from './components/custom/Header'

function App() {
  return (
    /* Relative container jo poori height lega */
    <div className='relative w-half min-h-screen overflow-x-hidden'>
      
      {/* Header ko image ke upar chipka diya */}
     <div className='absolute top-0 left-0 w-full z-50'>
        <Header /> 
      </div>
      {/* Hero section jo poori screen cover karega */}
      <main className='w-full min-h-screen'>
        <Hero />
      </main>

    </div>
  )
}

export default App
