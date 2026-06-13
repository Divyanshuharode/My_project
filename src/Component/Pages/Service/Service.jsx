import React from 'react'
import './Service.css'
import Nav from '../../Navbar/Nav.jsx'
import CardComponent from './Cards/Cards.jsx'
import { Link } from 'react-router-dom'
function Service() {
  return (
    <>
      <div className='App' >
        {/* <div className='topnav'> */}
          <Nav></Nav>
        {/* </div> */}

        {/* heading information secssion */}

        <div className='headingtop'>
          <h1 style={{ fontSize: '70px', fontFamily: 'initial', textSpacingTrim: 'space-all' }}>Core Transport Services</h1>
          <p>Scalable, secure, and smart logistics designed for <br /> the modern marketplace.</p>
        </div>
        <div className='topimg'></div>

        {/* cards secssion  */}

        <div className='cards'>
          <h1>A Solution for Every Shipment</h1>
          <p>Discover our specialized services, each executed <br />   with the highest standard of care.</p>
        </div>
        <CardComponent></CardComponent>
        <div className='bottum_img'>
          <h1>Partner with a <br /> Leader in Logistics</h1><br />
          <p>Request a personalized quote and discover a <br /> more reliable way to ship.</p>
          <button style={{backgroundColor:"rgb(81,0,29)" , borderRadius:'5px', width:'15%' , height:'45px'}}><Link to='./login'></Link>REQUEST A QUOTE</button>
        </div>
      </div>
    </>
  )
}

export default Service