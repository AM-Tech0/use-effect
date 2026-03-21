import React,{useState,useEffect} from 'react'
import Nav from './component/Navbar';
import Filter from './component/Filter';
import {Url, Data}  from '../src/data';
import Cards from './component/Cards'
import {toast} from "react-toastify";
import Spinner from './component/Spinner';
const App = () => {
  const [course,setCourse]=useState('');
  const [loading,setLoading]=useState(true);
  const [category, setCategory]=useState(Data[0].title)
  useEffect(()=>{
    const fetchData=async()=>{
      setLoading(true)
      try{
        const response=await fetch(Url);
    const data=await response.json();
    // Save Data
    setCourse(data.data);
    // console.log(data.data);
      }
      catch(error)
      {
        toast.error("Network Issue")
      }
    }
    fetchData();
    setLoading(false);
  },[])
  return (
    <div className='min-h-screen flex flex-col bg-indigo-950 bg-opacity-75'>
      {/* <div className="h-screen flex items-center justify-center bg-gray-100">
       <h1 className="text-4xl font-bold text-blue-600">
         React 18 + Tailwind CSS Working 🚀
       </h1>
     </div> */}
    <Nav/>
    <Filter filter={Data} category={category} setCategory={setCategory}/>
    <div className='flex flex-wrap w-11/12 max-w-[1200px] space-x-4 gap-y-4 mx-auto py-4 justify-center items-center min-h-[50vh]'>
         {loading?(<Spinner></Spinner>):(<Cards courses={course} category={category}/>)} 
    </div>
    </div>
  )
}
 
export default App





































// import React, {useState,useEffect} from 'react';
// import './App.css';

// function App() {
//     const [width, setWidth] = useState(window.innerWidth);

//   useEffect(() => {
//     function handleResize() {
//       setWidth(window.innerWidth);
//     }

//     window.addEventListener("resize", handleResize);

//     return () => window.removeEventListener("resize", handleResize);
//   }, []);
//   return (
//     <div className="App">
//      {/* <div className="h-screen flex items-center justify-center bg-gray-100">
//        <h1 className="text-4xl font-bold text-blue-600">
//          React 18 + Tailwind CSS Working 🚀
//        </h1>
//      </div> */}
//      <h1>Width: {width}px</h1>;
//     </div>
//   );
// }

// export default App;
