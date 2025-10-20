import React, { use, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Register = () => {
    const {createUser, setUser, updateUser} = use(AuthContext)
    const [error, setError] = useState("");
    const [nameError, setNameError] = useState("")
    const navigate = useNavigate();
  const handleRegister = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    if(name.length < 5){
      setNameError("Your Name should be more than 5 characters")
      return
    }else{
      setNameError("")
    }
    // register user/ create user----------------------
    createUser(email, password)
    .then(result => {
        // update user
        updateUser({displayName: name, photoURL: photo})
        .then(()=> {
          setUser({...result.user, displayName: name, photoURL: photo})
          navigate("/")
        })
        .catch(error => {
          console.log(error.message)
          setUser(result.user)
        })
        setUser(result.user)
    })
    .catch(error => {
        // alert(error.message)
        setError(error.code)
    })
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl p-5">
        <div className="card-body">
          <h2 className="font-semibold text-2xl text-center">
            Register Your Account
          </h2>
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Name</label>
              <input 
              type="text" 
              name="name"
              className="input" 
              placeholder="name"
              required
              />
              <p className="text-red-500 text-xs">{nameError}</p>
              {/* photo url */}
              <label className="label">Photo URL</label>
              <input 
              type="text" 
              name="photo"
              className="input" 
              placeholder="Photo URL" 
              required
              />
              {/* email */}
              <label className="label">Email</label>
              <input 
              type="email" 
              name="email"
              className="input" 
              placeholder="Email" 
              required
              />
              {/* password */}
              <label className="label">Password</label>
              <input 
              type="password" 
              name="password"
              className="input" 
              placeholder="Password" 
              required
              />
              {/* register button */}
              <button type="submit" className="btn btn-neutral mt-4">
                Register
              </button>
              <p className="text-red-500 text-xs">{error}</p>
              <p className="font-semibold text-center pt-3">
                Allready Have An Account ? Please{" "}
                <Link to="/auth/login" className="text-secondary">
                  Login
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
