import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assetes'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const EmailVerify = () => {
  //add cookie to the request
  axios.defaults.withCredentials = true
  const {backendUrl,isLoggedin,userData ,getUserData} = useContext(AppContent)
  const inputRef = React.useRef([])
  let navigate = useNavigate()

  //Automatically moved to next after enter otp
  const handleInput = (e,index)=>{
    if(e.target.value.length > 0 && index < inputRef.current.length-1){
      inputRef.current[index + 1].focus()
    }
  }

  //Automatically delete after backspace
  const handleKeyDown = (e,index)=>{
    if(e.key === 'Backspace' && e.target.value === '' && index > 0){
      inputRef.current[index - 1].focus()
    }
  }

  //Automatically fill after the paste
  const handlePaste = (e)=>{
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('')
    pasteArray.forEach((char,index)=>{
      if(inputRef.current[index]){
        inputRef.current[index].value = char
      }
    })
  }

  //for email/otp verification
  const onSubmitHandler = async (e)=>{
    try {
      e.preventDefault()
      const otpArray = inputRef.current.map(e => e.value)
      const otp = otpArray.join('')

      const {data} = await axios.post(backendUrl + '/api/auth/verify-account',{otp}
        ,{ withCredentials: true } 
      )
      if(data.success){
        toast.success(data.message)
        getUserData()
        navigate('/')
      }
      else{
         toast.error(data.message)
      }
      console.log("Sending OTP verification request...");
      console.log("Response from server:", data);

    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    isLoggedin && userData && userData?.isAccountVerified && navigate('/')
  },[isLoggedin, userData, navigate])
  
  return (
    <>
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <img
              src={assets.Glogo}
              alt="Logo"
              height="100"
              width="100"
              style={{ objectFit: "contain" }}
            />
          </Box>
          <Paper
  elevation={8}
  sx={{
    p: 4,
    width: 400,
    mx: "auto",
    mt: 8,
    textAlign: "center",
    borderRadius: 4,
    background: "linear-gradient(135deg, #f9f9f9 0%, #ffffff 100%)",
  }}
>
  <Box sx={{ mb: 3 }}>
    <Typography variant="h5" sx={{ fontWeight: 600, color: "#333" }}>
      Email Verification
    </Typography>
    <Typography variant="body1" sx={{ color: "text.secondary", mt: 1 }}>
      Enter the 6-digit OTP sent to your email Id
    </Typography>
  </Box>

  {/* ✅ Wrap inputs and button inside ONE form */}
  <Box
    component="form"
    onSubmit={onSubmitHandler}
    onPaste={handlePaste}
    sx={{
      display: "flex",
      flexDirection: "column",
      gap: 3,
    }}
  >
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      {Array(6)
        .fill(0)
        .map((_, index) => (
          <TextField
            key={index}
            variant="outlined"
            inputProps={{
              maxLength: 1,
              style: {
                textAlign: "center",
                fontSize: "20px",
                fontWeight: 600,
                width: "45px",
                height: "45px",
              },
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                transition: "0.3s",
                "&:hover fieldset": {
                  borderColor: "#1976d2",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "#1565c0",
                  boxShadow: "0 0 6px rgba(25, 118, 210, 0.4)",
                },
              },
            }}
            inputRef={(el) => (inputRef.current[index] = el)}
            onInput={(e) => handleInput(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        ))}
    </Box>

    <Button
      variant="contained"
      fullWidth
      type="submit"
      sx={{
        py: 1.2,
        fontSize: "16px",
        borderRadius: 3,
        background: "linear-gradient(90deg, #1976d2, #2196f3)",
        textTransform: "none",
        fontWeight: 600,
        letterSpacing: 0.5,
        "&:hover": {
          background: "linear-gradient(90deg, #1565c0, #1976d2)",
        },
      }}
    >
      Verify OTP
    </Button>
  </Box>
</Paper>

    </>
  )
}

export default EmailVerify