import { Suspense } from 'react'
import './App.css'
import Countries from './components/countries/countries'
const countriesPromies=fetch('https://openapi.programming-hero.com/api/all')
.then(res=>res.json())
function App() {
  

  return (
    <>
    
  <Suspense fallback={<p>Lo Lo loading....</p>}>
    <Countries countriesPromies={countriesPromies}></Countries>
  </Suspense>
      
    </>
  )
}

export default App
