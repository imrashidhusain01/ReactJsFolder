import React from 'react'
import Card from './components/Card'

function App() {
  return (
    <div className='parent'>
      <Card user='Rashid' age={22} img='https://i.pinimg.com/736x/46/6d/0f/466d0f79c9a3e0bb253ba2ed1bd119bd.jpg' />
      <Card user='Husain' age={23} img='https://i.pinimg.com/736x/73/f6/bf/73f6bf747ff2e7cedb86e04ca83dbcc3.jpg' />
      <Card user='Rashid' age={22} img='https://i.pinimg.com/736x/46/6d/0f/466d0f79c9a3e0bb253ba2ed1bd119bd.jpg' />
      <Card user='Husain' age={23} img='https://i.pinimg.com/736x/73/f6/bf/73f6bf747ff2e7cedb86e04ca83dbcc3.jpg' />
      <Card user='Rashid' age={22} img='https://i.pinimg.com/736x/46/6d/0f/466d0f79c9a3e0bb253ba2ed1bd119bd.jpg' />
      <Card user='Husain' age={23} img='https://i.pinimg.com/736x/73/f6/bf/73f6bf747ff2e7cedb86e04ca83dbcc3.jpg' />
    </div>
  )
}

export default App