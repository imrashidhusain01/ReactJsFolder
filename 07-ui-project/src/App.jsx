import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import { MdTag } from 'react-icons/md'

function App() {

  const users=[
    {
      img:'https://i.pinimg.com/736x/ac/c8/69/acc86962d0a75985d83bb5e7510f4d99.jpg',
      intro:'',
      color:'royalblue',
      tag:'Satisfied'
    },
    {
      img:'https://i.pinimg.com/736x/b5/79/bb/b579bbc520b848b7c92320cdc2a63248.jpg',
      intro:'',
      color:'lightseagreen',
      tag:'Underserved'
    },
    {
      img:'https://i.pinimg.com/736x/82/15/6e/82156efb97036511e62c4e3156e823da.jpg',
      intro:'',
      color:'orange',
      tag:'Underbanked'
    },
    {
      img:'https://i.pinimg.com/1200x/58/b4/7a/58b47af20cd961924ac78da4a6ec5255.jpg',
      intro:'',
      color:'Pink',
      tag:'Understand'
    },
    {
      img:'https://i.pinimg.com/736x/1b/54/7b/1b547bc0640ab730c3ba5ff99121b7f9.jpg',
      intro:'',
      color:'Black',
      tag:'Average'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App