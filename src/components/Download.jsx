import { width } from '@fortawesome/free-brands-svg-icons/fa11ty'
import React from 'react'

function Download() {
  return (
    <>
        <div className='w-full min-h-170 flex flex-wrap justify-center items-center bg-[#FFF7E2] gap-10 px-5 '>
            <div className='w-132 min-h-155 flex flex-col justify-center items-center'>
                <h1 className='max-w-132 text-4xl font-bold font-dmsans text-[#3A643B] pb-5'>Download Amrutam Ayurveda App Now</h1>
                <p className='max-w-132 text-xl font-normal font-dmsans text-[#676767] pb-11'>The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! Apart from mimicking the website, the app has added benefits</p>
                <div className='max-w-120 flex flex-wrap justify-center gap-5'>
                    <div className='w-55 h-20 flex justify-center items-center border border-[#DCD8CD] rounded-2xl'>
                        <img src="comment.png" alt="" />
                        <h3>Access to Prescriptions</h3>
                    </div>
                    <div className='w-55 h-20 flex justify-center items-center border border-[#DCD8CD] rounded-2xl'>
                        <img src="comment.png" alt="" />
                        <h3>Track health efficiently</h3>
                    </div>
                    <div className='w-55 h-20 flex justify-center items-center border border-[#DCD8CD] rounded-2xl'>
                        <img src="comment.png" alt="" />
                        <h3>Direct Chat with Doctors</h3>
                    </div>
                    <div className='w-55 flex justify-center items-center border border-[#DCD8CD] rounded-2xl mb-10'>
                        <img src="comment.png" alt="" />
                        <h3>In-app reminders for consultations</h3>
                    </div>
                </div>
                <div className='max-w-125 flex flex-wrap justify-center items-center gap-3'>
                    <img src="appstore.png" alt="" style={{width: "242px",}}/>
                    <img src="playstore.png" alt=""  style={{width: "242px",}} />
                </div>
            </div>
            <div className='w-150 flex justify-center items-center my-10'>
                <img src="download.png" alt="" style={{width: "550px", maxHeight: "520px"}} />
            </div>
        </div>
    </>
  )
}

export default Download