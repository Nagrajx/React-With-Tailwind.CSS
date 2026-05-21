import React, { useState } from 'react'

const App = () => {

    const [num, setNum] = useState(0)
  function increae(){
       setNum(num+1)
  }

  function decrease(){
    setNum(num-1)
  }


    return (
        <> 
        <div className='mt-19 p-19 flex  flex-col justify-center  items-center'>
               <div className='bg-red-300 w-[100px] p-10'>
                  <h1>{num}</h1>
               </div>
             
              <div className='flex gap-10 mt-10'>
                 <button onClick={increae}>Increase</button>
               <button onClick={decrease}>Decrase</button>
              </div>
              
        </div>
                
      </>
    )
}

export default App