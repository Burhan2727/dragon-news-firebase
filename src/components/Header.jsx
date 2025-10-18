import React from 'react';
import logo from "../assets/logo.png"
import { format } from "date-fns";
const Header = () => {
    return (
        <div className='flex flex-col items-center justify-center gap-3'>
            <img className='w-[400px]' src={logo} alt="" />
            <p className='font-medium text-accent'>{format(new Date(),"EEEE, MMMM dd, yyyy")}</p>
        </div>
    );
};

export default Header;