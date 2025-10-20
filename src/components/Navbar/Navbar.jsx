import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userLogo from "../../assets/user.png"
import { AuthContext } from '../../provider/AuthProvider';
const Navbar = () => {
    const {user, logOut} = use(AuthContext)
    const handleLogOut = ()=>{
        logOut()
        .then(()=>{
            alert("you logged out successful!!!")
        })
        .catch(error => {
            alert(error.message)
        })
    }
    return (
        <div className='flex justify-between items-center'>
            <div className=''></div>
            <div className='flex gap-5 text-accent'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </div>
            <div className='flex gap-5'>
                <img className='w-12 h-12 rounded-full object-cover' src={user? user.photoURL:userLogo} alt="userlogo" />
                {
                    user? <button onClick={handleLogOut} className='btn btn-primary px-10'>Log-Out</button> :<Link to="/auth/login" className='btn btn-primary px-10'>Login</Link>
                }
                
            </div>
        </div>
    );
};

export default Navbar;