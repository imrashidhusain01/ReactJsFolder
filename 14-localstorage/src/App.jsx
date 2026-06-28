import React from 'react'

function App() {
  localStorage.clear()
  // sessionStorage.clear()
  // localStorage.setItem('user','Rashid')
  // localStorage.setItem('age',18)
  // const user=localStorage.getItem('user')
  //const age=localStorage.getItem('age')
  // console.log(user,age);
  // localStorage.removeItem('user')

  // const user ={
  //   username:'Rashid',
  //   age:31,
  //   city:'Gajraula'
  // }
  // localStorage.setItem('user',JSON.stringify(user))
  // console.log(user);

  // const user=localStorage.getItem('user')
  // console.log(typeof(user));

  const user=JSON.parse(localStorage.getItem('user'))
  console.log(typeof(user));
  
  

  return (
    <div>

    </div>
  )
}

export default App