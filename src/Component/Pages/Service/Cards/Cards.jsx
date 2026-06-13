import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './Cards.css'

function CardComponent() {
    return (
        <>
            <div>
                <div className='cards1' >
                    <Card className='scard1'>
                        <Card.Img variant="top" src="https://static.wixstatic.com/media/c837a6_c551b56538c44ed398cbc9551a662d94~mv2.jpg/v1/crop/x_0,y_444,w_1024,h_506/fill/w_880,h_435,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE%20(32)_edited.jpg" />
                        <Card.Body>
                            <Card.Title className='card_title' style={{fontSize:'30px'}}>Full Truckload (FTL)</Card.Title>
                            <Card.Text style={{fontSize:'15px' , fontFamily:'Georgia,Times New Roman,Times,serif'}}>
                                Dedicated, direct transport for your high <br /> -volume shipments.
                            </Card.Text>
                            {/* <Button variant="primary">Go somewhere</Button> */}
                        </Card.Body>
                    </Card>
                    <Card className='scard2'>
                        <Card.Img variant="top" src="https://static.wixstatic.com/media/c837a6_d4d44f5b83de457993f4729b90344df2~mv2.jpg/v1/crop/x_129,y_496,w_895,h_443/fill/w_880,h_435,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE%20(25)_edited.jpg" />
                        <Card.Body>
                            <Card.Title className='card_title' style={{fontSize:'30px'}}>Less-Than-Truckload (LTL)</Card.Title>
                            <Card.Text style={{fontSize:'15px' , fontFamily:'Georgia,Times New Roman,Times,serif'}}>
                                Cost-effective solutions for smaller freight, <br /> consolidated for efficiency.
                            </Card.Text>
                            {/* <Button variant="primary">Go somewhere</Button> */}
                        </Card.Body>
                    </Card>
                </div>  
                <div className='cards2' >
                    <Card className='scard3'>
                        <Card.Img variant="top" src="https://static.wixstatic.com/media/c837a6_964c88597c6244ecaf2fdf2ba523d5ab~mv2.jpg/v1/crop/x_0,y_489,w_1024,h_506/fill/w_880,h_435,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE.jpg" />
                        <Card.Body>
                            <Card.Title className='card_title' style={{fontSize:'30px'}}>Expedited Freight</Card.Title>
                            <Card.Text style={{fontSize:'15px' , fontFamily:'Georgia,Times New Roman,Times,serif'}}>
                                Time-critical delivery with guaranteed <br /> speed and precision.
                            </Card.Text>
                            {/* <Button variant="primary">Go somewhere</Button> */}
                        </Card.Body>
                    </Card>
                    <Card className='scard4'>
                        <Card.Img variant="top" src="https://static.wixstatic.com/media/c837a6_f8b0c81486784b28a0e137ddec84f2b6~mv2.jpg/v1/crop/x_0,y_582,w_1536,h_760/fill/w_880,h_435,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/ai-generated-IMAGE%20(23).jpg" />
                        <Card.Body>
                            <Card.Title className='card_title' style={{fontSize:'30px'}}>Specialized Hauling</Card.Title>
                            <Card.Text style={{fontSize:'15px' , fontFamily:'Georgia,Times New Roman,Times,serif'}}>
                                Expert handling for oversized, high-value, or <br /> temperature-sensitive cargo.
                            </Card.Text>
                            {/* <Button variant="primary">Go somewhere</Button> */}
                        </Card.Body>
                    </Card>
                </div>
            </div>
        </>
    )
}

export default CardComponent;