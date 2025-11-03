import { ArrowRight } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { UserButton , useClerk , useUser } from '@clerk/clerk-react'


const Navbar = () => {

  const navigate = useNavigate()
  const {user} = useUser()
  const {openSignIn} = useClerk()

  return (
 <div className='fixed z-5 w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32'> 

  <h1 
    onClick={() => navigate('/')} 
    className="flex items-center cursor-pointer font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 px-10 py-2.5 text-2xl "
  >
    EasyAi
  </h1>

   {
    user ? <UserButton/>
     :
     (  <button onClick={() => openSignIn()} className='flex items-center bg-primary text-white rounded-full gap-2 px-10 py-2.5'>
    Get Started <ArrowRight className='w-4 h-4'/>
  </button>)
   }


 

</div>

  )
}

export default Navbar