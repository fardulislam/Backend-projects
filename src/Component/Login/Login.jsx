import React from "react";

const Login = () => {

    const hendlesignin = (e)=>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value
        console.log(email,password)
    }
  return (
    <div>
      <div className="card bg-base-100 mx-auto  w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
         <form onSubmit={hendlesignin} action="">
             <fieldset className="fieldset">
            <label className="label">Email</label>
            <input name="email" type="email" className="input" placeholder="Email" />
            <label className="label">Password</label>
            <input name="password" type="password" className="input" placeholder="Password" />
            <div>
              <a className=" link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
         </form>
          
        </div>
      </div>
    </div>
  );
};

export default Login;
