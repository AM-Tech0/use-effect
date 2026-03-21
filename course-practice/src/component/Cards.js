import React,{useState} from 'react'
import Card from './Card';

const Cards = (props) => {
     const [liked,setLiked]=useState([]);

  const getCourses = () => {
    if(props.category==="All"){
         let allCourses = [];
    // console.log(props.courses);
    Object.values(props.courses).forEach((cate) => {
      if (Array.isArray(cate)) {
        cate.forEach((cour) => {
          allCourses.push(cour);
        });
      }
    });
    return allCourses;
    }
    else{
        return props.courses[props.category];
    }
   
  };
const dataAll=getCourses();
  return (
    <div>
        {}
      <div className='flex flex-wrap justify-center gap-4 mb-4'>
        {dataAll.map((course) =>{return (
          <Card key={course.id} courses={course} liked={liked} setLiked={setLiked}/>
        )})}
      </div>
    </div>
  )
}

export default Cards;
