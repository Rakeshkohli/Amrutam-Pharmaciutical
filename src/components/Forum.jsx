import React from 'react'
import Replies from './Replies'

function Forum() {
  return (
    <>
        <div className='w-full h-50 flex flex-col justify-center items-center bg-[url(forum.png)] bg-cover bg-no-repeat gap-14'>
            <div>
                <h1 className='text-3xl font-medium font-dmsans'>Find Discussions Related To Ayurveda Here</h1>
            </div>
            
        </div>
        <div className='w-177 flex flex-col border border-[#E0E0E0] rounded-3xl mx-auto my-13'>
            <div className='flex'>
                <div className='w-1/2 text-center border-b-4 border-b-[#3A643B] pt-11 pb-5 ml-4'>
                    <h2 className='text-xl font-dmsans font-semibold'>Questions</h2>
                </div>
                <div className='w-1/2 text-center border-b-4 border-b-[#E0E0E0] pt-11 pb-5 mr-4'>
                    <h2 className='text-xl font-dmsans font-semibold'>Thoughts</h2>
                </div>
            </div>
            <div className=' flex flex-col items-center gap-8 px-4 py-8'>
                <div className='w-152 flex gap-2'>
                    <div className='w-134 h-12 flex justify-between items-center bg-white text-sm font-medium font-nunito border border-[#E0E0E0] rounded-lg'>
                        <i class="fa-solid fa-magnifying-glass" style={{color: '#2E2F2E', padding: '10px'}}></i>
                        <input type="search" name="" id="" className='w-125 h-full outline-0 text-xl' />
                    </div>
                    <div className='w-12 h-full bg-white border border-[#E0E0E0] rounded-lg p-2.5'>
                        <i class="fa-solid fa-filter"></i>
                    </div>
                </div>
                <div className='w-full flex flex-row justify-between items-center'>
                    <div className='flex flex-row items-center gap-3'>
                        <img src="priyasingh.png" alt="" className='w-13 h-13 rounded-full'/>
                        <h2 className='text-base font-semibold font-dmsans text-[#3A643B]'>Priya Singh</h2>
                    </div>
                    <button className='bg-[#3A643B] rounded-lg text-sm text-white font-medium font-dmsans px-21 py-2.5'>Ask Question</button>
                </div>
                
            </div>
            <Replies/>
            <Replies/>
            <Replies/>
        </div>
        <div className='flex justify-center items-center text-2xl font-semibold py-4 mb-16'><h2 className='font-dmsans'>Load More</h2><i class="fa-solid fa-angles-down"></i></div>
    </>
  )
}

export default Forum