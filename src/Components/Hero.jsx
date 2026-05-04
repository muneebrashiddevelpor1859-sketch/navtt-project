import React from 'react'

function Hero() {
  return (
   <section class="text-gray-600 body-font ">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class=" md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium italic text-gray-900">WELCOME TO THE 
        <br class="hidden lg:inline-block"/>MOBILE ZONE
      </h1>
      <p class="mb-8 leading-relaxed italic">All Mobiles details for my wensite  pour-over freegan heirloom neutra air plant cold-pressed tacos poke beard tote bag. Heirloom echo park mlkshk tote bag selvage hot chicken authentic tumeric truffaut hexagon try-hard chambray.</p>
      <div class="flex justify-center">
        <button class="inline-flex text-white  bg-linear-to-r from-indigo-500 to-teal-400 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">Start over</button>
        <button class="ml-4 inline-flex text-gray-700 bg-gray-100 border-0 py-2 px-6 focus:outline-none hover:bg-gray-400  hover:text-amber-50 rounded text-lg">About us</button>
      </div>
    </div>
    <div class=" md:w-1/2">
      <img class="object-cover object-center rounded translate-8 " alt="hero" src="main-img.jpg"/>
    </div>
  </div>
</section>
  )
}

export default Hero
