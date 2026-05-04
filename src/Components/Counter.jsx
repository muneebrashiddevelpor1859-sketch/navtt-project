import React from 'react'

function Counter() {
  return (
    <section class="text-gray-300  body-font bg-[linear-gradient(to_right,rgba(5,5,5,0.6),rgba(50,50,50,0.8)),url('acssets/smallbg1.webp')] bg-cover bg-center">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-wrap -m-4 text-center">
      <div class="p-4 sm:w-1/4 w-1/2">
        <h2 class="title-font font-medium sm:text-4xl text-3xl text-gray-300">2.7K</h2>
        <p class="leading-relaxed text-gray-400">Users</p>
      </div>
      <div class="p-4 sm:w-1/4 w-1/2">
        <h2 class="title-font font-medium sm:text-4xl text-3xl text-gray-300">1.8K</h2>
        <p class="leading-relaxed text-gray-300">Subscribes</p>
      </div>
      <div class="p-4 sm:w-1/4 w-1/2">
        <h2 class="title-font font-medium sm:text-4xl text-3xl text-gray-300">35</h2>
        <p class="leading-relaxed text-gray-300">Downloads</p>
      </div>
      <div class="p-4 sm:w-1/4 w-1/2">
        <h2 class="title-font font-medium sm:text-4xl text-3xl text-gray-300">4</h2>
        <p class="leading-relaxed text-gray-300">Products</p>
      </div>
    </div>
  </div>
</section>
  )
}

export default Counter
