import React from 'react'

const ContactForm = () => {
  return (
    <div>
      <form className="contact-form">
      <h3>Send us a message</h3>
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Your Message" rows="4" required></textarea>
      <button type="submit">Submit</button>
    </form>
    </div>
  )
}

export default ContactForm
