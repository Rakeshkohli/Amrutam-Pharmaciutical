import React from 'react'

function Replies() {
  return (
    <>
        <div className=' border-t-2 border-t-[#E0E0E0] px-4.5 py-5'>
            <div className='flex justify-between items-center pr-7'>
                <div className='flex gap-4'>
                    <img src="anonymous.png" alt="" className='w-13 h-13 border rounded-full'/>
                    <div>
                        <h2 className='text-lg font-normal font-dmsans'>Anonymous</h2>
                        <h3 className='text-sm text-[#8D8D8D] font-semibold font-dmsans'>5 days ago</h3>
                    </div>
                </div>
                <i class="fa-solid fa-ellipsis-vertical" style={{fontSize: '20px'}}></i>
            </div>
            <h2 className='text-base font-medium font-dmsans py-4'>Question: Can Ayurveda help with stress and mental health issues?</h2>
            <p className='text-sm text-[#1F1F1F] font-normal font-dmsans'>Explores the potential benefits of traditional Ayurvedic practices in managing stress and improving mental well-being, examining holistic approaches like herbal remedies, meditation, and lifestyle adjustments.</p>
            <div className='flex justify-between py-6'>
                <h2 className='text-sm text-[#8D8D8D] font-semibold font-dmsans'>Replies • 10 reply</h2>
                <h2 className='text-base text-[#3A643B] font-semibold font-dmsans'>View all 9 replies</h2>
            </div>
            <div className=' flex justify-end  mb-7'>
                <div className='w-11/12 bg-[#F3FAF1] rounded-lg px-5.5 py-4'>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-5'>
                            <img src="mathewadams.jpg" alt="" className='w-13 h-13 rounded-full'/>
                            <div>
                                <h2 className='text-base font-semibold font-dmsans'>Dr. Mathew Adams</h2>
                                <h3 className='text-sm text-[#8D8D8D] font-semibold font-dmsans'>5 days ago</h3>
                            </div>
                        </div>
                        <i class="fa-solid fa-ellipsis-vertical" style={{fontSize: '20px'}}></i>
                    </div>
                    <p className='text-sm font-normal font-dmsans py-3'><span className='font-semibold'>Ans.</span> Ayurveda offers holistic approaches like herbal remedies, lifestyle adjustments, and relaxation techniques to alleviate stress and support mental well-being. It emphasizes personalized care and natural methods to address the root causes of mental health challenges, promoting balance and harmony in mind and body.</p>
                    <div className='flex items-center gap-1'>
                        <i class="fa-solid fa-heart" style={{color: '#3A643B'}}></i><h5 className='text-base font-medium text-[#3A643B]'>2</h5>
                        <i class="fa-regular fa-comment fa-flip-horizontal" style={{color: '#8d8d8d'}}></i><h5 className='text-base font-medium text-[#8D8D8D]'>2</h5>
                    </div>
                </div>
            </div>
            <div className='w-3/4 flex gap-10 border-t-2 border-t-[#E0E0E0] py-6 mx-auto'>
                <div className='flex items-center gap-1 text-[17.48px] text-[#8D8D8D]'><i class="fa-regular fa-heart"></i><h5 className=' font-normal font-dmsans'>23 Likes</h5></div>
                <div className='flex items-center gap-1 text-[17.48px] text-[#8D8D8D]'><i class="fa-regular fa-message fa-flip-horizontal"></i><h5 className=' font-normal font-dmsans'>10 Reply</h5></div>
                <div className='flex items-center gap-1 text-[17.48px] text-[#8D8D8D]'><i class="fa-regular fa-bookmark"></i><h5 className=' font-normal font-dmsans'>3 Saves</h5></div>
            </div>
        </div>
    </>
  )
}

export default Replies