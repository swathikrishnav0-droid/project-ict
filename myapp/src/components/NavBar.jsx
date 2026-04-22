import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
       <AppBar>
        <Toolbar>
           <h3>Myapp</h3>&nbsp;&nbsp;
           <Link to="/">
           <Button variant='contained'color='success'>Login</Button>
           </Link>&nbsp;&nbsp;

           <Link to="/s">
           <Button variant='contained'color='success'>Signup</Button>
           </Link>&nbsp;&nbsp; 

           <Link to="/state">
           <Button variant='contained'color='success'>state</Button>
           </Link>&nbsp;&nbsp;

           <Link to="/name">
           <Button variant='contained'color='success'>Name</Button>
           </Link>&nbsp;&nbsp;

             <Link to="/Api">
           <Button variant='contained'color='success'>Api</Button>
           </Link>&nbsp;&nbsp;

        </Toolbar>
       </AppBar>
    </div>
  )
}

export default NavBar
