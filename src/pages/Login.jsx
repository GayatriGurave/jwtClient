import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import React, { useContext, useState } from 'react'
import { assets } from '../assets/assetes'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
const Login = () => {
  
  const {backendUrl,setisLoggedin,getUserData} = useContext(AppContent)

  const [state, setstate] = useState('Sign Up')
  const [name, setname] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')

  const onSubmitHandler = async (e)=>{
    try {
      e.preventDefault()
      console.log("Submitting:", state, name, email, password)

      axios.defaults.withCredentials = true
        if(state === 'Sign Up'){
         const {data}= await axios.post(backendUrl+'/api/auth/register',{name,email,password})
        //  const {data}= await axios.post('http://localhost:5000/api/auth/register',{name,email,password})
         if(data.success){
          setisLoggedin(true)
          getUserData()
          navigate('/')
         }
         else{
          toast.error(data.message)
        }
        
        }
      else{
        const {data}= await axios.post(backendUrl + '/api/auth/login',{email,password})
         if(data.success){
          setisLoggedin(true)
          getUserData()
          navigate('/')
         }
         else{
          toast.error(data.message)
        }
      }
      
    } catch (error) {
      toast.error(error.message)
    }
  }
  let navigate = useNavigate()
  return (
    <>
    <img onClick={()=>navigate('/')} src={assets.Glogo} alt='' style={{height:100,width:100, objectFit:'contain', position:'sticky'}}/>
   <Box
   sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        height: '80vh',
        gap: 1,
        backgroundColor: '#f9fafb',
      }}
   >
    <Paper
          elevation={6}
          sx={{
            p: 4,
            width: 360,
            borderRadius: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            backgroundColor: '#fff',
          }}
        >
    <Box sx={{ display:'flex',flexDirection:'column',alignItems:'center'}}>
      <Typography variant='h5'>{state === 'Sign Up'? 'create Account' : 'Login'}</Typography>
      <Typography variant='h6'>{state === 'Sign Up'? 'create your Account' : 'Login to your acount'}</Typography>
      
    </Box>
    <Box  sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          width: '300px',
          mt: 1,
          cursor:'pointer'
        }}  component='form' onSubmit={onSubmitHandler}>
          
      {state === 'Sign Up' && (<TextField label='Full Name' variant='outlined'
       onChange={e=>setname(e.target.value)} value={name}
    InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <img
                  src={assets.person_icon}
                  alt='person'
                  width={22}
                  height={22}
                />
              </InputAdornment>
            ),
          }}
    />)}
    
    <TextField label='Email Id' variant='outlined' type='email'
    onChange={e=>setemail(e.target.value)} value={email}
    InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <img
                  src={assets.mail_icon}
                  alt='mail'
                  width={22}
                  height={22}
                />
              </InputAdornment>
            ),
          }}
          
    />
     <TextField label=' Password' variant='outlined' type='password'
     onChange={e=>setpassword(e.target.value)} value={password}
    InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <img
                  src={assets.lock_icon}
                  alt='password'
                  width={22}
                  height={22}
                />
              </InputAdornment>
            ),
          }}
          
    />
    <Typography sx={{color:'blue'}} onClick={()=>navigate('/reset-password')}>Forget Password?</Typography>
    <Button type='submit' variant='contained'>{state}</Button>
    {state === 'Sign Up' ? (<Typography>Already have an account? <span onClick={()=>setstate('Login')} style={{color:'blueviolet', textDecoration: 'underline', textDecorationColor: 'bluevoilet'}}>Login here</span></Typography>)
     : (<Typography>Don't have an account? <span onClick={()=>setstate('Sign Up')} style={{color:'blueviolet', textDecoration: 'underline', textDecorationColor: 'bluevoilet'}}>Sign Up</span></Typography>)}
    
    
    </Box>
    </Paper>
   </Box>
    
    </>
  )
}

export default Login