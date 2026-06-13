import React from 'react'
import './Card.css'
import Card from 'react-bootstrap/Card';

function CardComponent() {
    return (
        <div className="cardSection">

            <h1 className="cardHeading">
                Integrated Freight Solutions
            </h1>

            <hr />

            <div className="cardTop">

                <span>
                    We provide a comprehensive range of services tailored to your
                    business's unique shipping demands.
                </span>

                <button className="buttC">
                    EXPLORE OVER SERVICES
                </button>

            </div>


            <div className="cardD">


                <Card className="serviceCard">

                    <Card.Img 
                    src="https://static.wixstatic.com/media/c837a6_c551b56538c44ed398cbc9551a662d94~mv2.jpg/v1/crop/x_0,y_346,w_1024,h_638/fill/w_568,h_354,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE%20(32).jpg"
                    />

                    <Card.Body>
                        <Card.Title>
                            Full Truckload
                        </Card.Title>

                        <Card.Text>
                            Dedicated, direct transport for your high-volume shipments.
                        </Card.Text>

                    </Card.Body>

                </Card>



                <Card className="serviceCard">

                    <Card.Img 
                    src="https://static.wixstatic.com/media/c837a6_d4d44f5b83de457993f4729b90344df2~mv2.jpg/v1/crop/x_178,y_438,w_822,h_512/fill/w_564,h_351,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE%20(25).jpg"
                    />

                    <Card.Body>

                        <Card.Title>
                            LTL Freight
                        </Card.Title>

                        <Card.Text>
                            Cost-effective solutions for smaller freight, consolidated for efficiency.
                        </Card.Text>

                    </Card.Body>

                </Card>




                <Card className="serviceCard">

                    <Card.Img 
                    src="https://static.wixstatic.com/media/c837a6_33d203c567764c4dac54316534b6a0cb~mv2.png/v1/crop/x_0,y_745,w_1792,h_1117/fill/w_566,h_353,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Copy%20of%20Wix%20Style%20-%20Photoshoot%20Collection%20-%209%20images_Copy%20of%20Wix%20Style%20-%20Photoshoot%20Collec.png"
                    />

                    <Card.Body>

                        <Card.Title>
                            Express Delivery
                        </Card.Title>

                        <Card.Text>
                            Time-critical delivery with guaranteed speed and precision.
                        </Card.Text>

                    </Card.Body>

                </Card>


            </div>

        </div>
    )
}

export default CardComponent;