import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = (props) => {
  return (
    <>
    <div className='py-10 px-18 flex gap-20  items-center h-[90vh]' >
        <LeftContent />
        <RightContent  user={props.user}/>
    </div> 
    </>
  )
}

export default Page1Content