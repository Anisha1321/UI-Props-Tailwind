import React from 'react'
import Page1LeftContent from './Page1LeftContent'
import Page1RightContent from './Page1RightContent'

const Page1Content = (props) => {
  return (
    <div className='py-10 flex items-center gap-10 h-[93vh] px-18'>
        <Page1LeftContent/>
        <Page1RightContent users={props.users} />
    </div>
  )
}

export default Page1Content