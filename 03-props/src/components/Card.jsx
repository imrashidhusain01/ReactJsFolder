import React from 'react'

function Card(props) {
  return (
    <div className='card'>
      <img src={props.img} />
      <h1>{props.user},{props.age}</h1>
      <p>My Name is Rashid Husain </p>
      <button>View Profile</button>
    </div>
  )
}

export default Card