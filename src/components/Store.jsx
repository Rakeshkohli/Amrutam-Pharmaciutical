import React from 'react'

function Store() {
  return (
    <>
        <div className='w-full h-50 flex flex-col justify-center items-center bg-[url(background.png)] bg-cover bg-no-repeat gap-14'>
            <div>
                <h1 className='text-4xl font-semibold font-poppins text-[#333448]'>Store</h1>
            </div>
            <div className='w-152 flex justify-between'>
                <div className='w-134 h-12 flex justify-between items-center bg-white rounded-lg'>
                    <i class="fa-solid fa-magnifying-glass" style={{color: '#2E2F2E', padding: '10px'}}></i>
                    <input type="search" name="" id="" className='w-125 h-full outline-0 text-xl' />
                </div>
                <div className='w-12 h-full bg-white rounded-lg p-2.5'>
                    <img src="box.png" alt="" />
                </div>
            </div>
        </div>
    </>
  )
}

export default Store