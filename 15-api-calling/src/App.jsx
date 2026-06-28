// ---------------axios and async await-----------------------//
import axios from 'axios'
import { useState } from 'react';

function App() {

  // const getData = async () => {
  //  const response=await axios.get('https://jsonplaceholder.typicode.com/users')
  //   const {data}=await axios.get('https://jsonplaceholder.typicode.com/users') 
  //  console.log(response.data);
  // }

  const [data, setData] = useState([])
  
   const getData = async  () => {
    const response=await axios.get('https://picsum.photos/v2/list')
   
    setData(response.data)
  }

  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
      {/* {data.map(function(elem,idx){ */}
      {data.map(function(){

        return <h3>hello</h3>
        //return <h3>hello {idx}</h3>
        //  return <h3>hello{elem.author} {idx}</h3>
      })}
      </div>
    </div>
  )
}

export default App

// ----------------------async await and api calling------------------------//
// import React from 'react'

// function App() {
  // function getData(){
  //   const response=fetch('https://jsonplaceholder.typicode.com/todos/1')
  //   console.log(response);
  //   }

    // async function getData(){
    // const response=await fetch('https://jsonplaceholder.typicode.com/todos/1')
    // console.log(response);
    // }

    // const getData = async() => {
    //   const response=await fetch('https://jsonplaceholder.typicode.com/users')
    //   const data= await response.json()
    //   console.log(data)
    // }

//   return (
//     <div>
//        <button onClick={getData}>Get Data</button>
//     </div>
//   )
// }

// export default App