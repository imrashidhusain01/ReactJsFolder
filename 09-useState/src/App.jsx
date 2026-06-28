import React from 'react'
import { useState } from 'react'

const App = () => {
  const [first, setfirst] = useState(0)
  function increaseNum(){
    setfirst(first+1)
  }
  function decreaseNum(){
    setfirst(first-1)
  }
  function jumpNum(){
    setfirst(first+50)
  }
  return (
    <div>
      <h1>{first}</h1>
      <button onClick={increaseNum}>Increse</button>
      <button onClick={decreaseNum}>Decrese</button>
      <button onClick={jumpNum}>Jump by 5</button>
    </div>
  )
}

export default App


// import React from 'react'
// import { useState } from 'react'

// function App() {
//   const [num, setfirst] = useState(10)
//   const [a,seta]= useState('Rashid')
   
//   function myFun(){
//     setfirst(30)
//     seta('Husain')
//   }

//   return (
//     <div>
//      <h1>Value of is a {num}<br />String of is a {a}</h1> 
//      <button onClick={myFun}>Click</button>
//     </div>
//   )
// }

// export default App