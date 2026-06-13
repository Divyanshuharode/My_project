import React from 'react'
import './Footer.css'

function Foot() {
  return (
    <footer className='footer'>


      {/* Company Details */}
      <div className='footer-box'>

        <h4>Divyansh Logistic</h4>

        <p>
          Your trusted partner for fast,
          secure and reliable transportation services.
        </p>

        <p>
          Email: Divyanshuharode75@gmail.com <br />
          Phone: +91-XXXXXX3212
        </p>

      </div>



      {/* Office Details */}
      <div className='footer-box'>

        <h4>Head Office</h4>

        <p>
          Address:  F-sector kolar road bhopal  <br />
          bhopal , madhya pradesh, India
        </p>

        <p>
          Working Hours: <br />
          Mon - Sat (9AM - 7PM)
        </p>

      </div>



      {/* Contact Details */}
      <div className='footer-box'>

        <h4>Get in Touch</h4>

        <p>
          Contact Person: Divyanshu harode <br />

          Mobile: +91-XXXXXX3212 <br />

          Email: divyanshlogistic@gmail.com
        </p>

      </div>



      {/* Links */}
      {/* <div className='footer-box'> */}

        {/* <h4>Quick Links</h4> */}

        {/* <p>
          Home <br />
          About Us <br />
          Services <br />
          Contact
        </p> */}

      {/* </div> */}


    </footer>
  )
}

export default Foot;