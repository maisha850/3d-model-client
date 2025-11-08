import React, { use, useEffect, useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { IoIosAddCircle } from 'react-icons/io';
import { TbBoxModel } from 'react-icons/tb';
import { Link, NavLink } from 'react-router';
import { AuthContext } from './Auth/AuthContext';

const Navbar = () => {
  const {user , logOut} = use(AuthContext)
    const links = <>
    
    <NavLink className="mr-8 flex items-center gap-1" to='/'><FaHome size={18}></FaHome> Home</NavLink>
    <NavLink className="mr-8 flex items-center gap-1" to='/allModels'> <TbBoxModel size={18} />
 All Models</NavLink>
    <NavLink className="mr-8 flex items-center gap-1" to='/addModels'> <IoIosAddCircle size={18} />Add Models</NavLink>
    <NavLink className="mr-8 flex items-center gap-1" to='/myModels'> <IoIosAddCircle size={18} />My Models</NavLink>
    <NavLink className="mr-8 flex items-center gap-1" to='/myDownloads'> <IoIosAddCircle size={18} />My Download</NavLink>
    </>
    const handleLogOut=()=>{
      logOut()
      .then((res)=>{
    console.log(res.user)
    
})
.catch((err)=>{
    console.log(err)
    }
  )}
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");


  useEffect(() => {
    const html = document.querySelector("html");
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);


  const handleTheme = (checked) => {
    setTheme(checked ? "dark" : "light");
  };

    return (
        <div className="navbar px-10 bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
    {links}
      </ul>
    </div>
    <a className="text-primary font-bold text-xl">3DModel</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {links}
    </ul>
  </div>
  <div className="navbar-end flex items-center gap-2">
    {user && <img className='w-9 h-9 rounded-full' src={user?.photoURL || `https://www.shutterstock.com/image-vector/beautiful-girl-pink-hijab-muslim-260nw-2443591467.jpg`}></img>}
    {user ? <button className='btn btn-primary' onClick={handleLogOut}>Sign Out</button> : <Link className=' btn btn-primary' to='/logIn'>Sign In</Link>}
    <input
           onChange={(e) => handleTheme(e.target.checked)}
           type="checkbox"
           defaultChecked={localStorage.getItem('theme') === "dark"}
           className="toggle"/>

  </div>
</div>
    );
};

export default Navbar;