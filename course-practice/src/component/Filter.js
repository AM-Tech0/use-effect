import React from 'react'

const Filter = (props) => {
  return (
    <div>
      <div className='flex flex-wrap w-11/12 max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center items-center'>{props.filter.map((item)=>{
        return(
            <button className={`font-semibold text-white bg-black m-1 px-2 py-1 hover:bg-opacity-50 border-2 transition duration-300 rounded-lg`} key={item.id}>{item.title}</button>
        )
        
      })}</div>
    </div>
  )
}

export default Filter


//  ${category===item.title?"bg-opacity-60 border-white":"bg-opacity-40 border-transparent"}