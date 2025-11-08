import React, {  useState } from 'react';
import { useLoaderData } from 'react-router';
import ModelCard from './ModelCard';

const AllModels = () => {
    const data = useLoaderData()
    const [models , setModels]=useState(data)
      const [loading, setLoading] = useState(false)
    const handleSearch=(e)=>{
e.preventDefault()
const searchText = e.target.search.value;
setLoading(true)
fetch(`http://localhost:3000/search?name=${searchText}`)
.then(res=>res.json())
.then(data => {
   console.log('after search' , data)
   setModels(data)
   setLoading(false)
})
    }
    
    return (
       <div>
      <div className="text-2xl text-center font-bold"> All Models</div>
      <p className=" text-center mb-10 ">Explore 3d models.</p>
<form className=' flex gap-1 mb-5 justify-center' onSubmit={handleSearch}>
   <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" name='search' className="grow" placeholder="Search" />

</label>
 <button className='btn btn-primary'>Search</button>
</form>
{loading ? <span className='loading loading-ball loading-xl mx-auto'></span> : <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
         {models.map(model => <ModelCard key={model._id} model={model}/>)}
      </div>
  }
        </div> 
    );
};

export default AllModels;