import React from 'react'

const Filter = (props) => {
    function filterHandler(title){
        props.setCategory(title);
    }
  return (
    <div>
      <div className='flex flex-wrap w-11/12 max-w-max space-x-4 gap-y-4 mx-auto py-4 justify-center items-center'>{props.filter.map((item)=>{
        return(
            <button className={`font-semibold text-white bg-black m-1 px-2 py-1 hover:bg-opacity-50 border-2 transition duration-300 rounded-lg hover:opacity-50 ${props.category===item.title?"bg-opacity-60 border-white":"border-transparent bg-opacity-40"}`} key={item.id}  onClick={ ()=>filterHandler(item.title)}>{item.title}</button>
        )
        
      })}</div>
    </div>
  )
}

export default Filter;