import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone } from '@fortawesome/free-solid-svg-icons/faPhone'
import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <>
        <div className='w-full flex items-center h-16 bg-neutral-700'>
            <div className='w-3/4 flex justify-end mr-21'>
                <h1 className='text-xl/[140%] text-neutral-300 font-dmsans font-medium'>Your first 5 minutes instant call is free.</h1>
            </div> 
            <div className='w-1/4 flex justify-start items-center'>
                <button className='w-88 h-12 flex justify-center items-center font-dmsans text-base text-white bg-[#3A643B] rounded-2xl'><i class="fa-solid fa-phone" style={{paddingRight: "5px",color: "#3A643B"}}></i>Try Instant Free call Now</button>
            </div>
        </div>
        <div className='w-full h-36 flex flex-col justify-between items-center bg-[#FFF7E2]'>
            <div className='flex justify-center items-center pt-5'>
                <div className='flex items-center text-xl'><i class="fa-solid fa-phone" style={{paddingRight: "5px",color: "#3A643B"}}></i><h2 className='text-xl font-normal text-[#3A643B]'>+91 9826352321</h2></div>
                <div><img src="logo.png" alt="" /></div>
            </div>
            <div className='flex justify-center items-center pb-5'>
                <div className='w-172 flex justify-between'>
                    <a className='text-xl font-medium font-dmsans text-[#3A643B]' href="">Home</a>
                    <a className='text-xl font-medium font-dmsans text-[#3A643B]' href=''>Find Doctors</a>
                    <a className='text-xl font-medium font-dmsans text-[#3A643B]' href=''>Lab Tests</a>
                    <Link to='/' className='text-xl font-medium font-dmsans text-[#3A643B] ' href=''>Shops</Link>
                    <Link to='/forum' className='text-xl font-medium font-dmsans text-[#3A643B]' href=''>Forums</Link>
                    <a className='text-xl font-medium font-dmsans text-[#3A643B]' href=''>About Us</a>
                </div>
                <div className='w-64 ml-18'>
                    <ul className='w-64 h-12 flex justify-between items-center'>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#D2D9D2]'><img src="wallet.png" alt="" style={{width: "24px",}} /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#D2D9D2]'><img src="cart.png" alt="" /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#D2D9D2]'><img src="notification.png" alt="" /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#D2D9D2]'><img src="Frame.png" alt="" /></li>
                        <li><i class="fa-solid fa-angle-down"></i></li>
                    </ul>
                </div>
            </div>
        </div>
    </>
  )
}

export default Header