import React from 'react'

const Spinner = () => {
  return (
    <div>
      <div className='flex flex-col justify-center items-center space-y-3'>
        <div className='w-14 h-14 rounded-full spinner'></div>
        <p>Loading</p>
      </div>
      
    </div>
  )
}

export default Spinner
