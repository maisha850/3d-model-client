import React, { use } from 'react';
import { AuthContext } from './Auth/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user, loading}= use(AuthContext)
    const location = useLocation()
    if(loading){
        return <span className='mx-auto  loading loading-dots loading-xl flex items-center justify-center'></span>
    }
    if(user){
        return children
    }
    return <Navigate state={location.pathname} to='/logIn'></Navigate>

};

export default PrivateRoute;