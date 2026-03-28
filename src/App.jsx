import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
const App = () => {

  const users = [
        {
            img: 'https://images.unsplash.com/photo-1507206130118-b5907f817163?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
            intro:'',
            tag:'Satisfied'
        },
        {
            img: 'https://images.unsplash.com/photo-1598221860268-4c711f099b6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8',
            intro:'',
            tag:'Satisfied'
        },
        {
            img: 'https://images.unsplash.com/photo-1587614298171-a223667e51c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D',
            intro:'',
            tag:'UnderServed'
        },
        {
            img: 'https://plus.unsplash.com/premium_photo-1661774723035-de53c21c9838?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D',
            intro:'',
            tag:'UnderBanked'
        },
        
        {
            img: 'https://images.unsplash.com/photo-1615561177861-76ac4aeeed8e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDUxfHx8ZW58MHx8fHx8',
            intro:'',
            tag:'Satisfied'
        }
    ]


  return (
    <div>
      <Section1 users={users}/>
      {/* <Section2 /> */}
    </div>
  )
}

export default App