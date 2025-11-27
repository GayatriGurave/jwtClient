import Box from '@mui/material/Box'
import React, { useContext } from 'react'
import { assets } from '../assets/assetes'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { AppContent } from '../context/AppContext'

const Headers = () => {

  const {userData} = useContext(AppContent)
  return (
    <>
    <Box sx={{display:'flex',
        flexDirection:'column', gap:0,
        alignItems:'center'}}>
     <img src={assets.robo_icon} style={{height:200,width:200,objectFit:'contain'}}/>
     <Typography variant='h4'>Hey {userData ? userData.name : 'Developers'} ! </Typography>
     <Typography variant='h5'>Welcome to our App</Typography>
     <Button variant='outlined'>Get Started</Button>
    </Box>
    </>
  )
}

export default Headers