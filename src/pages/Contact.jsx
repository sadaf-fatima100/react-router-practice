import React, { use } from 'react'
import './Contact.css'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
  const navigate = useNavigate();
  return (
    
      <div className="contact-container">
      <h2 className="heading">📞 Contact Page</h2>

      {/* Buttons */}
      <div className="contact-buttons">
        <button onClick={() => navigate("info")}>Contact Info</button>
        <button onClick={() => navigate("form")}>Contact Form</button>
      </div>
    </div>
  )
}

export default Contact
