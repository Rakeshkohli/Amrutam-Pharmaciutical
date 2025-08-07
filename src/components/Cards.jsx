import { faArrowRight, faSquarePlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { MoveRight } from 'lucide-react'
import React from 'react'

function Cards() {
  return (
    <>
        <div className='bg-[#FFF7E2] p-8'>
            <div className='max-w-279 mx-auto'>
                <h2 className='md:text-xl text-[3w] font-poppins font-medium pb-5'>Summer Collection</h2>
                <div className='flex justify-center gap-5'>
                    <div className='w-89 h-full flex flex-col justify-between text-center'>
                        <img className='w-89' src="hair-spa.png" alt="" />
                        <div className='flex justify-center items-end'>
                            <div className='flex flex-col'>
                                <h2 className='md:text-base text-[1.5vw] font-poppins sm:font-medium'>Amrutam Kuntal care Hair Spa | Do- it yourself Hair Treatment</h2>
                                <h3 className='md:text-sm text-[1.3vw] font-poppins font-normal'>₹649.00 • 200ml</h3>
                                <div className='flex justify-center items-center'>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px', color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <h3 className='text-base'>(52)</h3>
                                </div>
                            </div>
                            <i class="fa-solid fa-square-plus" style={{ fontSize: '24px', color: '#3A643B'}}></i>
                        </div>
                    </div>
                    <div className='w-89  flex flex-col justify-between text-center'>
                        <img className='w-89' src="herbal-shampoo.png" alt="" />
                        <div className='flex justify-center items-end'>
                            <div className='flex flex-col'>
                                <h2 className='md:text-base text-[1.5vw] font-poppins sm:font-medium'>Amrutam Kuntal care Hair Spa | Do- it yourself Hair Treatment</h2>
                                <h3 className='md:text-sm text-[1.3vw] font-poppins font-normal'>₹649.00 • 200ml</h3>
                                <div className='flex justify-center items-center'>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px', color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <h3 className='text-base'>(52)</h3>
                                </div>
                            </div>
                            <i class="fa-solid fa-square-plus" style={{ fontSize: '24px', color: '#3A643B'}}></i>
                        </div>
                    </div>
                    <div className='w-89 flex flex-col justify-between text-center'>
                        <img className='w-89' src="malt.png" alt="" />
                        <div className='flex justify-center items-end'>
                            <div className='flex flex-col'>
                                <h2 className='md:text-base text-[1.5vw] font-poppins sm:font-medium'>Amrutam Kuntal care Hair Spa | Do- it yourself Hair Treatment</h2>
                                <h3 className='md:text-sm text-[1.3vw] font-poppins font-normal'>₹649.00 • 200ml</h3>
                                <div className='flex justify-center items-center'>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px', color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <i class="fa-solid fa-star" style={{fontSize: '12px',color: '#f79420'}}></i>
                                    <h3 className='text-base'>(52)</h3>
                                </div>
                            </div>
                            <i class="fa-solid fa-square-plus" style={{ fontSize: '24px', color: '#3A643B'}}></i>
                        </div>
                    </div>
                    <div className='translate-y-1/3'>
                        <i class="fa-solid fa-arrow-right" style={{width: '72px', height: '72px', display: 'flex', justifyContent: 'center', alignItems: 'center',  fontSize: '23px', color: '#BCBCBC', border: 'solid 1px #bcbcbc', borderRadius: '50%' }} ></i>
                    </div>
                </div>
            </div>
        </div>
        
        
    </>
  )
}

export default Cards