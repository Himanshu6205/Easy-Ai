// import { ArrowRight } from 'lucide-react'
// import React from 'react'
// import { useNavigate } from 'react-router-dom'
// import { UserButton , useClerk , useUser } from '@clerk/clerk-react'

// const Navbar = () => {

//   const navigate = useNavigate()
//   const {user} = useUser()
//   const {openSignIn} = useClerk()

//   return (
//  <div className='fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32'>

//   <h1
//     onClick={() => navigate('/')}
//     className="flex items-center cursor-pointer font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 px-10 py-2.5 text-2xl "
//   >
//     EasyAi
//   </h1>

//    {
//     user ? <UserButton/>
//      :
//      (  <button onClick={() => openSignIn()} className='flex items-center bg-primary text-white rounded-full gap-2 px-10 py-2.5'>
//     Get Started <ArrowRight className='w-4 h-4'/>
//   </button>)
//    }

// </div>

//   )
// }

// export default Navbar

import { ArrowRight, Menu } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";
import { UserButton, useClerk, useUser } from "@clerk/clerk-react";

const Navbar = ({ Sidebar, setSidebar }) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();

  return (
    <div className="fixed top-0 left-0 z-50 w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32 bg-white/30">
      {/* Left Section: Brand + Mobile Menu Button */}
      <div className="flex items-center gap-3">
        {/* Hamburger Menu (visible only on mobile) */}
        <button
          onClick={() => setSidebar(!Sidebar)}
          className="sm:hidden p-2 rounded-md hover:bg-gray-200 transition"
        >
          <Menu className="w-6 h-6 text-gray-700" />
        </button>

        {/* Logo */}
        <h1
          onClick={() => navigate("/")}
          className="cursor-pointer font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 text-2xl"
        >
          EasyAi
        </h1>
      </div>

      {/* Right Section: Auth Buttons */}
      {user ? (
        <UserButton />
      ) : (
        <button
          onClick={() => openSignIn()}
          className="flex items-center bg-primary text-white rounded-full gap-2 px-6 py-2.5 text-sm sm:text-base"
        >
          Get Started <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
