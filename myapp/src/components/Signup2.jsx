import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup2 = () => {
  return (
    <div>
      <TextField label="name" variant="outlined" /><br/><br/>
       <TextField label="Email" variant="outlined"/><br/><br/>
       <TextField label="passsword" variant="outlined"/><br/><br/>
       <Button variant="contained">Contained</Button>
    </div>
  )
}

export default Signup2
