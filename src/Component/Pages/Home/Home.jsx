import React from 'react'
import './Home.css'
import CardComponent from './Cards/Card.jsx'
import Nav from '../../Navbar/Nav.jsx'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>

      {/* Navbar */}
      <Nav />

      {/* Hero Section */}
      <div className='bgimag'>
        <div className='homeinf'>
          <h1>
            Logistics, Redefined. <br />
            Delivery, Perfected
          </h1>

          <div className='sectiondiv'>
            <section>
              Vector Transit offers unparalleled freight solutions,
              <br />
              connecting your business with precision and reliability.
            </section>

            <section>
              <Link to="/service" className='serviceLink'>
                VIEW OUR SERVICES
              </Link>
            </section>
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <CardComponent />
      {/* <div className='cardsection'>
        
      </div> */}

      {/* Advantage Section */}
      <div className='advdiv'>
        <div style={{ width: "45%" }}>
          <h1>The Vector Advantage</h1>
          <br />

          <p>
            Experience the difference that a commitment to
            operational excellence makes for your supply chain
          </p>
        </div>

        <div className='advantageinf'>
          <h2>Punctual Delivery</h2>

          <p>
            We meet your deadlines, every single time,
            ensuring your supply chain remains uninterrupted
            and efficient.
          </p>

          <br />
          <hr />
          <br />

          <h2>Advanced Tracking</h2>

          <p>
            Experience real-time visibility from departure
            to arrival with our state-of-the-art logistics technology.
          </p>

          <br />
          <hr />
          <br />

          <h2>Unwavering Safety</h2>

          <p>
            Our absolute priority is the secure transit of your cargo,
            protected by rigorous safety standards and training.
          </p>
        </div>
      </div>

      {/* More Information */}
      <div className='moreinf'>

        <div className='img'>
          <img
            src="https://static.wixstatic.com/media/c837a6_be2666bc48834b98b121edea21244d02~mv2.jpg/v1/fill/w_572,h_548,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE%20(20).jpg"
            alt="Truck"
            style={{ height: "450px", width: "100%", objectFit: "cover" }}
          />
        </div>

        <div className='imgcont'>
          <h1>
            Modern Fleet, Maximum <br />
            Efficiency
          </h1>

          <br />

          <p>
            Our state-of-the-art vehicles are equipped
            for performance, safety, and reduced environmental impact.
          </p>

          <button className='servicelink'>
            <Link
              to="/services"
              style={{
                textDecoration: 'none',
                color: 'white'
              }}
            >
              VIEW OUR SERVICES
            </Link>
          </button>
        </div>
      </div>

      {/* Login Section */}
      <div className='loginimg'>

        <div className='login_inf'>

          <div className='login_inf1'>
            <h1>
              Ready to Optimize Your Logistics?
            </h1>

            <br />
            <hr />

            <p>
              Let’s discuss how Vector Transit
              can become an extension of your team.
            </p>
          </div>

          <div className='login_inf2'>
            <Link
              to="/login"
              className='login_inf_button'
              style={{ textDecoration: 'none' }}
            >
              GET A QUOTE
            </Link>
          </div>

        </div>

      </div>

    </>
  )
}

export default Home