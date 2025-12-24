import React from 'react'
import './style.scss'

const Loader = ({name = "Loading"}) => {
  return (
    <div className='loader'>
        <div className='animation'></div>
        <div className='title'> {name} </div>
        
        
    </div>
  )
}

export default Loader