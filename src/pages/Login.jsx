import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Login = () => {
    const [error, setError]= useState("")
    const {signIn} = use(AuthContext)
    const location = useLocation();
    const navigate = useNavigate();
    const handleLogin = (e)=>{
        e.preventDefault()
        const email = e.target.email.value;
        const password = e.target.password.value;
        signIn(email, password)
        .then(result => {
            const user = result.user
            // console.log(user)
            alert("successfully sign in")
            navigate(`${location.state? location.state : "/"}`)
        })
        .catch((error)=>{
            const errorCode = error.code;
            // const errorMessage = error.message;
            // alert(errorCode, errorMessage)
            setError(errorCode)
        })
    }
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl p-5">
        <form onSubmit={handleLogin} className="card-body">
          <h2 className="font-semibold text-2xl text-center">
            Login Your Account
          </h2>
          <fieldset className="fieldset">
            {/* email */}
            <label className="label">Email</label>
            <input type="email" name="email" className="input" placeholder="Email" />
            {/* password */}
            <label className="label">Password</label>
            <input type="password" name="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">Login</button>
            {
              error && <p className="text-red-500 text-xs">{error}</p>
            }
            <p className="font-semibold text-center pt-3">
              Dont’t Have An Account ? <Link to="/auth/register" className="text-secondary">Register</Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Login;
