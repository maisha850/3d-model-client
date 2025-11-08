import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../Components/Auth/AuthContext';
import ModelCard from './ModelCard';

const MyDownload = () => {
    const {user ,loading} = use(AuthContext)
    const [model , setModel]=useState([])
    useEffect(()=>{
        fetch(`http://localhost:3000/downloads?email=${user.email}`,{
 headers : {
                authorization : `Bearer ${user.accessToken}`
            }
        })
        .then(res=>res.json())
        .then(data => {
            console.log(data)
            setModel(data)
        })
    },[user])
        
   
    
        if(loading){
        return <span className='mx-auto  loading loading-dots loading-xl flex items-center justify-center'></span>
    }
    return (
        <div>
            
           <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
         {model.map(model => <ModelCard key={model._id} model={model}/>)}
      </div>
        </div>
    );
    
};

export default MyDownload;