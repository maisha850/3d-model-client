import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../Firebase.init';

const AuthProvider = ({children}) => {
    const [user , setUser]= useState(null)
    const [ loading , setLoading] = useState(true)
const provider = new GoogleAuthProvider()

const createUser=(email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
    }
   
    
    const logInUser=(email,password)=>{
        
        return signInWithEmailAndPassword(auth,email,password)

    }

    const signWithGoogle=()=>{
            setLoading(true)
        return signInWithPopup(auth, provider)
    }
    const logOut=()=>{
        return signOut(auth)
    }
    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth , (currentUser)=>{
            setUser(currentUser)
            setLoading(false)
        })
        return ()=>{
            unsubscribe()
        }
    },[])
    
   
const authInfo={
user , 
setUser,
loading,
createUser,
signWithGoogle,
logOut,
logInUser
}

    return (
     <AuthContext value={authInfo}>
        {children}
     </AuthContext>
    );
};

export default AuthProvider;