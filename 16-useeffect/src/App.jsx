import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

function App() {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function aChanging(){
    console.log('A ki value chang ho gai');
    
  }

  function bChanging(){
    console.log('B ki value chang ho gai');
  }

  useEffect(function(){
    // aChanging()
    bChanging()
    console.log('useEffect is Running')
  },[b])

  return (
    <div>
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button 
      onClick={()=>{
        setA(a+1)
      }}>ChangeA</button>
      <button
      onClick={()=>{
        setB(b-1)
      }}>ChangeB</button>
    </div>
  )
}

export default App

// import React from 'react'
// import { useState } from 'react';
// import { useEffect } from 'react'

// function App() {
//   const [num, setNum] = useState(0)
//   const [num2, setNum2] = useState(30)

//   useEffect(function(){
//     console.log('use effect is running');
//   },[num])
//   return (
//     <div>
//       <h1>num1 {num}</h1>
//       <h1>num2 {num2}</h1>
//       <button onMouseEnter={() => {
//         setNum(num+1)
//       }}
//       onMouseLeave={()=>{
//         setNum2(num2+10)
//       }}>Click</button>
//     </div>
//   )
// }

// export default App