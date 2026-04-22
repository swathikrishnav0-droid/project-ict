import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var[name,setname]=useState()
    
    const input1 =()=>{
        setname("React")
    }
    const input2 =()=>{
        setname("javascript")
    }
    const input3 =()=>{
        setname("HTML")
    }
  return (
    <div>
      <br/><br/><br/>
        <h1>welcome {name}</h1>
       <Button variant='contained'color='success'onClick={input1}>React</Button>&nbsp;&nbsp;
       <Button variant='contained'color='error'onClick={input2}>Javascript</Button>&nbsp;&nbsp;
       <Button variant='contained'color='warning'onClick={input3}>HTML</Button>&nbsp;&nbsp;
    </div>
  )
}

export default Name
