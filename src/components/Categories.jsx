import React from 'react'

function Categories() {
  return (
    <>
        <div className='bg-[#FFF7E2] p-8'>
            <div className='max-w-185 mx-auto'>
                <div className='flex justify-between items-start'>
                    <a href="" className='text-center'>
                        <div className='w-21 h-21 flex justify-center items-center  bg-white rounded-full'>
                            <img src="all.png" alt="" style={{width: '64px',height: '64px'}} />
                        </div>
                        <h2 className='text-lg font-normal font-poppins'>All</h2>
                    </a>
                    <a href="" className='text-center'>
                        <div className='w-21 h-21 flex justify-center items-center'>
                            <img src="hair.png" alt="" style={{width: '64px',height: '64px'}} />
                        </div>
                        <h2 className='text-lg font-normal font-poppins'>Hair</h2>
                    </a>
                    <a href="" className='text-center'>
                        <div className='w-21 h-21 flex justify-center items-center  bg-white rounded-full'>
                            <img src="skin.png" alt="" style={{width: '64px',height: '64px'}} />
                        </div>
                        <h2 className='text-lg font-normal font-poppins'>Skin</h2>
                    </a>
                    <a href="" className='text-center'>
                        <div className='w-21 h-21 flex justify-center items-center  bg-white rounded-full'>
                            <img src="stomach.png" alt="" style={{width: '64px',height: '64px'}} />
                        </div>
                        <h2 className='text-lg font-normal font-poppins'>Digestion</h2>
                    </a>
                    <a href="" className='text-center'>
                        <div className='w-21 h-21 flex justify-center items-center  bg-white rounded-full'>
                            <img src="bone.png" alt="" style={{width: '64px',height: '64px'}} />
                        </div>
                        <h2 className='text-lg font-normal font-poppins'>Bones</h2>
                    </a>
                    <a href="" className='text-center'>
                        <div className='w-21 h-21 flex justify-center items-center  bg-white rounded-full'>
                            <img src="immunity.png" alt="" style={{width: '64px',height: '64px'}} />
                        </div>
                        <h2 className='text-lg font-normal font-poppins'>Immunity</h2>
                    </a>
                    <a href="" className='text-center'>
                        <div className='w-21 h-21 flex justify-center items-center  bg-white rounded-full'>
                            <div className='w-16 h-16  flex justify-center items-center  bg-[#E0E8E2] rounded-full'>
                                <i class="fa-solid fa-angle-right" style={{fontSize: '25px', color: '#3A643B'}}></i>
                            </div>
                            {/* <img src="all.png" alt="" style={{width: '64px',height: '64px'}} /> */}
                        </div>
                    </a>
                </div>
            </div>
        </div>
    </>
  )
}

export default Categories