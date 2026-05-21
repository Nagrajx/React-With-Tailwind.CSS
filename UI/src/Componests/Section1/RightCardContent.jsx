import React from 'react'

export const RightCardContent = (props) => {
    return (
        <div>

            <div className='absolute top-0 left-0 h-full p-10 flex flex-col justify-between ' >
                <h2 className='bg-white text-2xl font-bold  rounded-full  h-12 w-12 flex justify-center items-center'>
                    {props.id+1}
                </h2>
                <div>
                    < p className='text-lg leading-relaxed text-white  mb-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio molestiae quidem iure impedit cum laboriosam, </p>
                    <div>
                        {/* if you want to pass specific color is first pass through props and write here style={{backgroundColor:props.color}} */}
                        <button className='bg-blue-600  text-white font-medium px-7 py-3 rounded-full text-lg'>{props.tag}</button>
                        <button className='bg-blue-600 text-white font-medium px-4 py-3 rounded-full'><i className="ri-arrow-right-line"></i></button>
                    </div>

                </div>
            </div>
        </div>
    )
}
