import React from 'react'
import './About.css'
import Nav from '../../Navbar/Nav'
import { Link } from 'react-router-dom'

function About() {
  return (
    <>

      {/* Navbar */}
      <Nav />

      {/* Hero Section */}
      <div className='aboutHero'>

        <div className='aboutOverlay'>

          <h1>Driven By Precision</h1>

          <p>
            Delivering logistics solutions with speed,
            reliability, and innovation across every mile.
          </p>

        </div>

      </div>

      {/* Company Section */}
      <div className='companySection'>

        <div className='companyText'>
          <h1>Who We Are</h1>

          <p>
            Vector Transit is a modern logistics and freight
            company committed to transforming transportation
            through operational excellence and advanced technology.
          </p>

          <p>
            From local freight movement to nationwide supply
            chain solutions, we help businesses deliver products
            safely, efficiently, and on time.
          </p>

          <button>
            <Link to="/service">OUR SERVICES</Link>
          </button>
        </div>

        <div className='companyImage'>
          <img
            src="https://static.wixstatic.com/media/c837a6_d4d44f5b83de457993f4729b90344df2~mv2.jpg/v1/crop/x_178,y_438,w_822,h_512/fill/w_900,h_650,al_c,q_85,enc_avif,quality_auto/ai-generated-IMAGE%20(25).jpg"
            alt="Truck"
          />
        </div>

      </div>

      {/* Mission Section */}
      <div className='missionSection'>

        <div className='missionCard'>
          <h2>Our Mission</h2>

          <p>
            To redefine freight transportation through
            reliability, transparency, and customer-first logistics.
          </p>
        </div>

        <div className='missionCard'>
          <h2>Our Vision</h2>

          <p>
            Building a smarter and faster logistics network
            for businesses worldwide.
          </p>
        </div>

        <div className='missionCard'>
          <h2>Our Values</h2>

          <p>
            Integrity, safety, efficiency, and innovation
            drive everything we deliver.
          </p>
        </div>

      </div>

      {/* Stats Section */}
      <div className='statsSection'>

        <div className='statBox'>
          <h1>10+</h1>
          <p>Years Experience</p>
        </div>

        <div className='statBox'>
          <h1>500+</h1>
          <p>Successful Deliveries</p>
        </div>

        <div className='statBox'>
          <h1>24/7</h1>
          <p>Customer Support</p>
        </div>

        <div className='statBox'>
          <h1>100%</h1>
          <p>Commitment to Safety</p>
        </div>

      </div>

      {/* CTA Section */}
      <div className='aboutCta'>

        <h1>Let’s Move Your Business Forward</h1>

        <p>
          Partner with Vector Transit for reliable,
          scalable, and modern logistics solutions.
        </p>

        <Link to="/login" className='ctaButton'>
          GET STARTED
        </Link>

      </div>

    </>
  )
}

export default About  