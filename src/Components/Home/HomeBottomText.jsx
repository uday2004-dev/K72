import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font1] flex  item-center justify-center gap-3 '>

    
      <Link className='text-[5.5vw] leading-[7vw] border-5 border-white hover:border-[#D3FD50] hover:text-[#D3FD50]  rounded-full px-10 pt-3 uppercase' to="/projects">Projects</Link>
    


      <Link className='text-[5.5vw] leading-[7vw] border-5 border-white  hover:border-[#D3FD50] hover:text-[#D3FD50] rounded-full px-10 pt-3 uppercase' to="/agence">Agence</Link>

    </div>
  )
}

export default HomeBottomText
