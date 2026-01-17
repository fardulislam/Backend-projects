import React, { useEffect, useState } from 'react';
import { Authcontext } from './Authcontext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../firebase/firebaseinit';

 const googleprovaider = new GoogleAuthProvider()

const Authprovaider = ({children}) => {

    const [user,setuser]=useState(null)
    const [loading,setloading]= useState(true)
 

    const createuser = (email,password)=>{
        setloading(true)

        return createUserWithEmailAndPassword(auth,email,password)
    }
    const singinuser = (email,password)=>{
        setloading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }

    const signinwithgoogle = ()=>{
        setloading(true)
        return signInWithPopup(auth,googleprovaider)
    }

    const signout = ()=>{
        setloading(true)
        return signOut(auth)
    }

    useEffect(()=>{
        const unsubcrib = onAuthStateChanged(auth,(currentuser)=>{
            setuser(currentuser)
            setloading(false)
        })
        return()=>{
            unsubcrib()
        }
    },[])

    const authinfo = {

        createuser,
        singinuser,
        signinwithgoogle,
        signout,
        user,
        loading,
    }
    return (
        <div>
           <Authcontext.Provider value={authinfo}>
            {children}
            </Authcontext.Provider> 
        </div>
    );
};

export default Authprovaider;