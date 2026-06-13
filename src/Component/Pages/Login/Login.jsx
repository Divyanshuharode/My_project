import React from 'react'
import './Login.css'
import Nav from '../../Navbar/Nav'

function Login() {

    return (

        <div className="bgc">


            <div className="topnav">
                <Nav />
            </div>




            <div className="main">



                {/* Mobile Heading */}

                <div className="mobile-header">

                    <h1>
                        Connect With Our Team
                    </h1>


                    <p>
                        Reach out for inquiries, quotes, or partnership
                        <br />
                        opportunities. We’re here to help.
                    </p>


                </div>





                {/* Contact Section */}


                <div className="login-inf">



                    {/* Desktop Heading */}

                    <div className="desktop-header">


                        <h1>
                            Connect With Our Team
                        </h1>


                        <p>
                            Reach out for inquiries, quotes, or partnership
                            <br />
                            opportunities. We’re here to help.
                        </p>


                    </div>






                    <div className="contact-info">


                        <section>

                            <h3>
                                Address
                            </h3>


                            <p>
                                F-sector Rajharsh colony
                                <br />
                                Kolar Road Bhopal (MP)
                            </p>


                        </section>





                        <section>

                            <h3>
                                Phone / Tel
                            </h3>


                            <p>
                                +91 ********3212
                            </p>


                        </section>





                        <section>

                            <h3>
                                Email
                            </h3>


                            <p>
                                info@mysite.com
                            </p>


                        </section>



                    </div>


                </div>







                {/* Login Form */}


                <div className="login-box">


                    <div className="two-input">


                        <div>

                            <label>
                                Enter your name *
                            </label>


                            <input type="text"/>

                        </div>




                        <div>

                            <label>
                                Enter your email *
                            </label>


                            <input type="email"/>

                        </div>


                    </div>







                    <div className="login-box-1">


                        <label>
                            Email
                        </label>


                        <input type="email"/>


                        <p>
                            ! Enter an email address like example@mysite.com.
                        </p>





                        <label>
                            Phone
                        </label>


                        <input type="text"/>



                        <p>
                            Enter a phone number.
                        </p>





                        <label>
                            Company
                        </label>


                        <input type="text"/>





                        <label>
                            What service are you interested in?*
                        </label>


                        <input type="text"/>




                        <p>
                            ! Choose an option.
                        </p>






                        <label>
                            Message
                        </label>


                        <input type="text"/>






                        <button>
                            Send Message
                        </button>



                    </div>


                </div>



            </div>


        </div>

    )
}


export default Login