import React, { use } from 'react';
import { Authcontext } from '../../Context/Authcontext';
import { Navigate, Outlet } from 'react-router';

const Priviteroute = () => {
    const {user,loading}=use(Authcontext)

    if(loading){
        return <div>loading.......</div>
    }

    if(!user){
        return <Navigate to={'/register'}></Navigate>
    }
    return <Outlet></Outlet>
};

export default Priviteroute;