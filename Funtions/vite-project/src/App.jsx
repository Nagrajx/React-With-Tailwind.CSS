import React from 'react'

export const App = () => {

  const btnClicked = () => {
    console.log("button is clicked")
  }

  const wheel = (elm)=>{
    console.log("Scrolling...... at speed",elm)
  }
  
  return (
    <div onWheel={(elm)=>{
      wheel(elm.deltaY)
    }}>

       <div className='h-screen'>
         page 1
       </div>
       <div className='h-screen'>Page 2</div>
       <div className='h-screen'>
        page 3
       </div>
    </div>
  )

}

export default App;