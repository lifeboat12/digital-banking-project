import React from 'react'
import {Bookmark} from 'lucide-react'

const App = (props) => {

  console.log(props.company);
  
  return (
    <div className='parent'>


      <div className='card'>
        <div className='top'>
          <img src={props.brandlogo} alt="" />
          <button>Save <Bookmark size={13}/></button>
        </div>
        <div className='center'>
          <h3 >{props.company} <span>{props.dateposted}</span></h3>
          <h2>{props.post}</h2>
          <div className='tags'>
             <h4 className='time-1'>{props.tag1}</h4>
             <h4 className='time-2'>{props.tag2}</h4>
          </div>
        </div>
        <div className='bottom'>
          <div className='tag'>
            <h4 className='dollors'>{props.pay}</h4>
            <p>{props.location}</p>
          </div>
            <button className='btn'>Apply now</button>
          </div>
        </div>
      </div>


  )

}



export default App