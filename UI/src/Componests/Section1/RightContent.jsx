import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
    console.log(props)
  return (
    <div id='right' className='h-full p-5 w-2/3 overflow-x-auto  flex  flex-nowrap gap-5 ' >
        {
            props.user.map(function(elem,idx){
                return (
                  
                        <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag}/>
                  
                )
            })
        }
    </div>
  )
}

export default RightContent