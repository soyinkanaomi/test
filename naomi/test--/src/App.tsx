// import React from 'react'

export const App = () => {
  return (

    
    <div className='font-sans bg-gray-100 min-h-screen flex flex-col'>
      
<header className='bg-white shadow-md py-9 px-9 h-18 flex justify-between fixed w-full items-center  '>
  <h1 className='font-bold font-inter text-2xl text-blue-600'>Plumpro Supply</h1>

<nav className='hidden md:flex space-x-8'>
  <a href="#home" className='hover:text-blue-600 transition'>Home</a>
  <a href="#products" className='hover:text-blue-600 transition'>Products</a>
  <a href="#contact" className='hover:text-blue-600 transition'>Contact</a>
</nav>
<button className='bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition'>Call Us</button>
</header>


{/* first div */}
<section id="home" className='w-full h-[330px] p-10  flex justify-between'>
  <div className="  flex flex-col  space-y-5"> 
  <h1 className="text-white font-bold text-md mt-20 text-5xl">Quality plumbing malterials <br /> and accesstories</h1>
    <p className=" text-gray-400 font-medium   text-[20px] text-md">Professional-grade supplies for contractors and homeowners. <br />Fast delivery,
competitive prices, expert support.</p>
  </div>
  <div className='bg-red-600'></div>
</section>

<section id="products" className=''>
  <div className="flex items-center flex-col space-y-5">
    <h1 className="font-bold text-2xl mt-5">Featured Products</h1>
    <p className="font-light text-sm text-[20px]">Discover our most popular plumbing materials and accessories, trusted by professionals
nationwide.</p>
  </div>

{/*  card */}
  <div  className='w-full h-[400px]  flex items-center p-10 justify-between'>

    {/* firstcard */}
    <div className='bg-gray-300 h-[296px] w-[390px] rounded-md shadow-md p-5'>
      <div  className="bg-white shadow-md rounded-md h-40 flex items-center justify-center w-full font-bold ">Valves</div>
      { <div className="  bg-blue-300 mt-4 max-w-none rounded-large p-2 ">
          <p>Valves</p>
      </div> }
      <p>Ball Valve - 1/2 inch</p> 
        <h3 className='text-blue-600'>₦24.99</h3>
    </div>


<div className='bg-gray-300 h-[296px] w-[390px] rounded-md shadow-md p-5'>
      <div  className="bg-white shadow-md rounded-md h-40 flex items-center justify-center w-full font-bold ">Valves</div>
      { <div className="  bg-blue-300 mt-4 max-w-none rounded-large p-2 ">
          <p>Valves</p>
      </div> }
      <p>Ball Valve - 1/2 inch</p> 
        <h3 className='text-blue-600'>₦24.99</h3>
    </div>


<div className='bg-gray-300 h-[296px] w-[390px] rounded-md shadow-md p-5'>
      <div  className="bg-white shadow-md rounded-md h-40 flex items-center justify-center w-full font-bold ">Valves</div>
      { <div className="  bg-blue-300 mt-4 max-w-none rounded-large p-2 ">
          <p>Valves</p>
      </div> }
      <p>Ball Valve - 1/2 inch</p> 
        <h3 className='text-blue-600'>₦24.99</h3>
    </div>
  </div>
  
</section>
<section id="contact" className="w-full p-7 bg-yellow-400 h-[370px]">
  <div></div>
  <div></div>
</section>
    </div> 
  )
}
