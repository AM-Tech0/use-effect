import React,{useState} from 'react'
import { FcLike } from "react-icons/fc";
import { FcLikePlaceholder } from "react-icons/fc";
import { toast } from 'react-toastify';
const Card = (props) => {
    const [read, setRead]=useState(true);
    const des=read?(props.courses.description.substring(0,100)+"...   "):(props.courses.description+("   "))
   
    function likedHandler(){
        if(props.liked.includes(props.courses.id))
        {
            // phle se liked hai
            props.setLiked((prev)=>prev.filter((cid)=>cid!== props.courses.id));
             toast.warning("Disliked Successfully") 
        }
        else {
            if(props.liked.length===0){
                props.setLiked([props.courses.id]);
            }
            else{
                props.setLiked((prev)=>[...prev,props.courses.id]);
            }
            toast.success("Liked Successfully");
        }
        
    }
  return (
    <div className='w-[300px] bg-indigo-950 bg-opacity-80 rounded-lg overflow-hidden'>
      <div className='relative'>
        <img src={props.courses.image.url} alt=''></img>
          <button className='absolute right-4 top-36 bg-white p-2 rounded-full transition-all duration-300 ease-out ' onClick={likedHandler}>
        {props.liked.includes(props.courses.id)?<FcLike className='text-2xl'></FcLike>:<FcLikePlaceholder className='text-2xl' />}
        
        
      </button>
      </div>
    
      <div className='p-4'>
        <p className='text-white font-semibold text-lg leading-6'>{props.courses.title}</p>
        <p className='text-white mt-2'>{des}
            <button className='text-teal-600 font-semibold text-xl' onClick={()=>{setRead(!read)}}>{read?("   Readmore"):("   Showless")}</button>
        </p>
      </div>
    </div>
  )
}

export default Card;
