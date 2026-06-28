import Button from './components/Button'
import Navbar from './components/Navbar'

function App() {

  return (
    <div>
      <Navbar />
      <Button />
    </div>
  )
}

export default App

// import React from 'react'
// import Navbar from './components/Navbar'
// import { useState } from 'react'

// function App() {

//   const [theme , setTheme ] = useState('light')

//   return (
//     <div>
//       <Navbar theme={theme}/>
//     </div>
//   )
// }

// export default App