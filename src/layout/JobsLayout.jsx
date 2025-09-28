import React from 'react'
import { Outlet } from 'react-router-dom'
import './JobsLayout.css'


const JobsLayout = () => {
  return (
    
    <div >
      <div className='jo-container'>
      <h1 >Jobs Openings</h1>
      <p>List of Current job openings in our company</p>
      </div>
      
      <Outlet />
    </div>
    
  )
}

export default JobsLayout
