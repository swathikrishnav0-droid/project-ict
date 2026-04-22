import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasic = () => {
    var[name,setname]=useState("swathi")
    var[a,seta]=useState()
    const inputHandle=(e)=>{
        setname(e.target.value)
    }
    const submit=()=>{
      seta(name);
    }
  return (
    <div>
        <br/><br/><br/>
        <h1>welcome {a}</h1>
        <TextField variant='outlined'onChange={inputHandle}/><br/><br/>
        <Button variant='contained'onClick={submit}>add</Button>
    </div>
  )
}

export default StateBasic
