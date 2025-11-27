import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaBars } from 'react-icons/fa'

function Books() {


  const [showCatogoryLIst,setShowCategoryList] = useState()
  return (
    <>
    <Header></Header>
    {/* login-book page */}
    <>
    <div className="flex flex-col justify-center items-center my-5">
      <h1 className="text-3xl font-bold my-5">All Books</h1>
      {/* search box */}
      <div className="flex my-5">
        <input type="text" className="border p-2 border-gray-400 w-100" placeholder='Search by Title'/>
        <button className='bg-black p-2 text-white'>Search</button>
      </div>
      {/* book & filter row */}
      
    </div>
    <div className="md:grid grid:cols-4 md:px-20 p-5 mb-10">
        {/* filter */}
        <div className="col-span-1">
          {/* filter title */}
          <div className="flex justify-between">
            <h1 className="text-2xl font-semibold">Filter</h1>
            <button onClick={()=>setShowCategoryList(!showCatogoryLIst)} className='text-2xl md:hidden'><FaBars/></button>
          </div>
          {/* filter option */}
          <div className={showCatogoryLIst?"block":"md:block hidden"}>
            {/* All books */}
            <div className="mt-3">
              <input type="radio" name="filter" id="flterNames" />
              <label htmlFor="filterName" className='ms-2'>All</label>
            </div>
            {/* user catergories //duplicate */}
            <div className="mt-3">
              <input type="radio" name="filter" id="flterNames" />
              <label htmlFor="filterName" className='ms-2'>Category Name</label>
            </div>
            
          </div>
        </div>
      </div>
    </>
    {/* No login-book page */}
    <Footer></Footer>
    </>
  )
}

export default Books