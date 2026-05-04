import React from 'react'
import {Link} from 'react-router-dom';

function Navbar() {
  return (
  <header className=' bg-linear-to-r from-indigo-500 to-teal-400 '>
  <div class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a class="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 "></path>
      </svg>
      <span class="ml-3 text-2xl cursor-pointer italic">Mobile Zone</span>
    </a>
    <nav class="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center cursor-pointer" >
      <Link to="/" class="mr-8 hover:text-gray-100">Home</Link>
      <Link to="/About" class="mr-8 hover:text-gray-100">About</Link>
      <Link to="/Services" class="mr-8 hover:text-gray-100">Services</Link>
      <Link to="/Pricing" class="mr-8 hover:text-gray-100">Pricing</Link>
      <Link to="/Contact" class="mr-8 hover:text-gray-100">Contact</Link>
    </nav>
    <button class="inline-flex items-center cursor-pointer bg-gray-100 border-0 py-1 px-3 focus:outline-none hover:bg-indigo-500 hover:text-amber-50  rounded text-base mt-4 md:mt-0">Sign up
      <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-1" viewBox="0 0 24 24">
        <path d="M5 12h14M12 5l7 7-7 7"></path>
      </svg>
    </button>
  </div>
</header>
  )
}

export default Navbar;
