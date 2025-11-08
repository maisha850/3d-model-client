import React, { use } from 'react';
import { AuthContext } from '../Components/Auth/AuthContext';
import { Link, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const AddModels = () => {
  const {user}= use(AuthContext)
  const navigate = useNavigate()
  const handleformData=(e)=>{
    e.preventDefault()
    const name = e.target.name.value;
    const category = e.target.category.value;
    const description = e.target.description.value;
    const thumbnail = e.target.thumbnail.value;
    const newUser={
   name : name,
   category : category,

description : description,
thumbnail : thumbnail,
created_at: new Date(),
downloads: 0,
created_by: user.email
    }
    fetch('http://localhost:3000/models',{
method: "POST",
headers:{
  'content-type': 'application/json'
},
body: JSON.stringify(newUser)
    })
    .then(res=>res.json())
    .then(data=>{
      console.log('After post', data)
      navigate('/allModels')

      Swal.fire({
  position: "top-end",
  icon: "success",
  title: "Model has been added",
  showConfirmButton: false,
  timer: 1500
});
    })

  }
    return (
        <div className='card-body bg-base-200 m-auto  p-10 max-w-lg rounded-2xl'>
          <h2 className="text-2xl font-bold text-center mb-6">Add New Model</h2>
          <form onSubmit={handleformData}>
            <fieldset className="fieldset">
          <label className="label">Name</label>
          <input name='name' type="text" className="input w-full rounded-full focus:border-0 focus:outline-purple-200" placeholder="Name" />
          <label className="label">Category</label>
         <select name='category' className='select w-full rounded-full focus:border-0 focus:outline-purple-200'>
          <option value="disabled">Select Category</option>
          <option value="Vehicles">Vehicles</option>
          <option value="Plants">Plants</option>
          <option value="Food">Food</option>
           <option value="Home & Living">Home & Living</option>
              <option value="Characters">Characters</option>
              <option value="Space">Space</option>
              <option value="Animals">Animals</option>
              <option value="Other">Other</option>
         </select>
       <label className='label'>Description</label>
       <textarea name='description' className=' w-full rounded-2xl textarea focus:border-0 focus:outline-purple-200' rows={3}>

       </textarea>
       <label className="label font-medium">Thumbnail URL</label>
            <input
              type="url"
              name="thumbnail"
              required
              className="input w-full rounded-full focus:border-0 focus:outline-purple-200"
              placeholder="https://example.com/image.jpg"
            />
          <button className="btn btn-primary rounded-full mt-4">Add</button>
       
        </fieldset>
          </form>
        </div>
    );
};

export default AddModels;