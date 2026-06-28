import React from 'react'
import { useState } from 'react'

function App() {
  const [title, setTitle] = useState('')

  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];

    copyTask.push({title, details})

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote =(idx) =>{
    const copyTask =[...task];
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div className='h-screen lg:flex  bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 items-start gap-4 p-10 flex-col'>
        <h1 className='text-4xl font-bold'>Add Notes</h1>
          <input 
        type='text' 
        placeholder='Enter Notes Heading'
        className='px-5 w-full py-2 border-2 rounded outline-none'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />

        <textarea
        type='text'
        className='px-5 w-full h-32 py-2 font-medium flex items-start flex-row border-2 outline-none border-2 rounded'
        placeholder='Write Details'
        value={details}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        />
        
        <button className='bg-white active:scale-95 w-full outline-none text-black px-5 py-2 rounded'>Add Notes</button>
        {/* <img  className='h-50' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3Wm4k96mayns66GbPlQbFrAKB2s6ff1_Byw&s" alt="" /> */}
        </form>
        <div className='lg:w-1/2  lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notess</h1>
         <div className='flex flex-wrap gap-5 mt-6 h-[90%] overflow-auto items-start justify-start'>
          {task.map(function(elem, idx){

            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://i.pinimg.com/474x/38/c1/43/38c14353877d2dfecb0c55df5bae3da7.jpg')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
              </div>
              <button onClick={() => {
                deleteNote(idx)
              }}className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
         </div>
        </div>
    </div>
  )
}

export default App