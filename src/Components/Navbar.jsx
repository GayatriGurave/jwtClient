import React, { useContext, useState } from "react";
import { assets } from "../assets/assetes";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../context/AppContext";
import Paper from "@mui/material/Paper";
import Fade from "@mui/material/Fade";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData,backendUrl, setuserData, setisLoggedin } = useContext(AppContent);
  const [hover, setHover] = useState(false);


  const sendVerificationOtp = async ()=>{
    try {
      axios.defaults.withCredentials = true
      const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if(data.success){
        navigate('/email-verify')
        toast.success(data.message)
      } else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
  const logout = async ()=>{
    try {
      axios.defaults.withCredentials = true
      const {data} = await axios.post(backendUrl + '/api/auth/logout')
      data.success && setisLoggedin(false)
      data.success && setuserData(false)
      navigate('/')
    } catch (error) {
        toast.error(error.message)
    }
  }

  return (
    <>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 4,
          }}
        >
          {/*  Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <img
              src={assets.Glogo}
              alt="Logo"
              height="100"
              width="100"
              style={{ objectFit: "contain" }}
            />
          </Box>

          {/*  Avatar or Login Button */}
          {userData ? (
            <Box
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              sx={{ position: "relative", display: "inline-block" }}
            >
              {/* Avatar Circle */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  background:
                    "linear-gradient(135deg, #667eea, #764ba2)",
                  borderRadius: "50%",
                  width: 45,
                  height: 45,
                  fontSize: 18,
                  fontWeight: 600,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                  cursor: "pointer",
                  transition: "0.3s ease",
                  "&:hover": {
                    transform: "scale(1.1)",
                    boxShadow: "0 6px 15px rgba(0,0,0,0.3)",
                  },
                }}
              >
                {userData.name[0].toUpperCase()}
              </Box>

              {/* Simple Hover Text Popup */}
              <Fade in={hover}>
                <Paper
                  sx={{
                    position: "absolute",
                    top: "55px",
                    right: 0,
                    backgroundColor: "white",
                    color: "black",
                    borderRadius: 2,
                    p: "6px 12px",
                    boxShadow: 3,
                    fontSize: 14,
                    zIndex: 10,
                    minWidth: 120,
                    textAlign: "center",
                  }}
                >
                  <Box>
                    {!userData.isAccountVerified && <Box onClick={sendVerificationOtp} sx={{ cursor: "pointer", "&:hover": { color: "#1976d2" } }}>
                    Verify Email
                  </Box>}
                    
                  <Box
                    
                    sx={{
                      mt: 1,
                      cursor: "pointer",
                      "&:hover": { color: "#d32f2f" },
                    }}
                    onClick={logout}
                  >
                    Logout
                  </Box>
                  </Box>
                </Paper>
              </Fade>
            </Box>
          ) : (
            <Button
              variant="contained"
              sx={{
                bgcolor: "#1976d2",
                textTransform: "none",
                px: 3,
                py: 1,
              }}
              onClick={() => navigate("/login")}
            >
              Login
              <img
                src={assets.arrow_login}
                style={{ height: 20, width: 20, objectFit: "contain", marginLeft: 8 }}
              />
            </Button>
          )}
        </Toolbar>
      </AppBar>
    </>
  );
};

export default Navbar;
