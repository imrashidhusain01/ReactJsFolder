import React, { useState } from 'react'

function App() {

  const [num, setNum] = useState({user:'Rashid', age:22})
  const btnFun = () => {
        setNum(prev=>({...prev,age:50}))
 
// const newNum = [...num]
// newNum.push(99)
// setNum(newNum)
//-----------------Batch Update-------------------
// setNum(prev=>(prev+1))
// setNum(prev=>(prev+1))
// setNum(prev=>(prev+1))
}
  return (
    <div>
      <h1>{num.user},{num.age}</h1>
      <button onClick={btnFun}>Click</button>
    </div>
  )
}

export default App

// import React, { useState } from 'react'

// function App() {
//   const [num, setNum] = useState({user:'Rashid',age:20})

//   function btnFun(){
//     const newNum={...num};
//     newNum.user='Husain'
//     newNum.age=22
//     setNum(newNum)
//   }
//   return (
//     <div>
//       <h1>{num.user},{num.age}</h1>
//       <button onClick={btnFun}>Click</button>
//     </div>
//   )
// }

// export default App