import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faFacebook, faInstagram, faYoutube, faTwitter, faLinkedin, faPinterest} from '@fortawesome/free-brands-svg-icons'
import React from 'react'

function Footer() {
  return (
    <>
        <div className='w-full flex justify-start'>
            <div className='w-full min-h-116 flex flex-wrap justify-around items-center gap-[5vw] bg-[#dbe3dc] px-6 py-20'>
                <div className='w-80'>
                    <h1 className='text-lg font-medium text-green-800 font-poppins pb-1'>Get in Touch</h1>
                    <h2 className='text-base font-normal font-poppins pb-3'>support@amrutam.global</h2>
                    <p className='text-base font-normal font-poppins pb-3'>Amarutam Pharmaceuticals Pvt.Ltd., chitragupt, Nai Sadak, Lashkar, Gwalior - 474001</p>
                    <h3 className='text-base font-normal font-poppins pb-3'>+91 9713171999</h3>
                    <ul className='flex gap-2'>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#3A643B]'><FontAwesomeIcon icon={faFacebook} style={{color: "#FFFFFF"}} /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#3A643B]'><FontAwesomeIcon icon={faInstagram} style={{color: "#FFFFFF"}} /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#3A643B]'><FontAwesomeIcon icon={faYoutube} style={{color: "#FFFFFF"}} /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#3A643B]'><FontAwesomeIcon icon={faTwitter} style={{color: "#FFFFFF"}} /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#3A643B]'><FontAwesomeIcon icon={faLinkedin} style={{color: "#FFFFFF"}} /></li>
                        <li className='w-9 h-9 flex justify-center items-center rounded-full bg-[#3A643B]'><FontAwesomeIcon icon={faPinterest} style={{color: "#FFFFFF"}} /></li>
                    </ul>
                </div>
                <div className='w-82'>
                    <h1 className='text-lg font-medium text-green-800 font-poppins pb-1'>Information</h1>
                    <ul  className='text-base font-normal font-poppins pb-3'>
                        <li>About Us</li>
                        <li>Terms and Conditions</li>
                        <li>Privacy Policy</li>
                        <li>Privacy Policy for Mobile App</li>
                        <li>Shopping, return and cancellation Policy</li>
                        <li>International Delivery</li>
                        <li>For Bussiness, Hotels and Resorts</li>
                    </ul>
                </div>
                <div className='w-85 flex flex-col'>
                    <h1 className='text-lg font-medium text-green-800 font-poppins pb-7'>Subscribe to our Newsletter and join Amrutam Family today!</h1>
                    <div className='flex '>
                        <input className='w-1/2 h-13 text-center border border-green-800 rounded-l-full' type="text" placeholder='Your Email Address'/>
                        <button className='w-1/2 h-13 bg-black text-base font-normal text-white font-poppins rounded-r-full px-5'>Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Footer