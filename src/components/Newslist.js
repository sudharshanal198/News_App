import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import myImage from '../logo.svg'
const Newslist = ({title,description,src,url}) => {
  return (
    <Card className='mb-3 d-inline-block mx-3 my-3 px-3 py-3' style={{ maxWidth: '345px',}}>
      <Card.Img style={{height:'200px'}} variant="top" src={src ? src:myImage} />
      <Card.Body>
        <Card.Title >{title.slice(0,60)}</Card.Title>
        <Card.Text>{description ? description.slice(0,80) :"Live NFL scores at CBSSports.com. Check out the NFL scoreboard, box scores, expe" }</Card.Text>
        <Button variant="primary" href={url}>Readmore</Button>
      </Card.Body>
    </Card>
  )
}


export default Newslist
