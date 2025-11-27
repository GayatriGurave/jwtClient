import React, { useState, useRef, useContext } from "react";
import { assets } from "../assets/assetes";
import { useNavigate } from "react-router-dom";
import { AppContent } from "../context/AppContext";
import {
  Box,
  Paper,
  TextField,
  Typography,
  InputAdornment,
  Button,
  Divider,
} from "@mui/material";
import axios from "axios";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const { backendUrl } = useContext(AppContent);
  axios.defaults.withCredentials = true;

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

  const inputRef = useRef([]);

  // ✅ Move to next input automatically
  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRef.current.length - 1) {
      inputRef.current[index + 1].focus();
    }
  };

  // ✅ Move to previous input on backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRef.current[index - 1].focus();
    }
  };

  // ✅ Handle OTP paste
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text");
    const pasteArray = paste.split("");
    pasteArray.forEach((char, index) => {
      if (inputRef.current[index]) {
        inputRef.current[index].value = char;
      }
    });
  };

  // ✅ Step 1: Send Reset OTP
  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/send-reset-otp`, { email });
      data.success ? toast.success(data.message) : toast.error(data.message);
      if (data.success) setIsEmailSent(true);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Step 2: Submit OTP
  const onSubmitOtp = (e) => {
    e.preventDefault();
    const otpArray = inputRef.current.map((el) => el.value);
    const enteredOtp = otpArray.join("");
    if (enteredOtp.length === 6) {
      setOtp(enteredOtp);
      setIsOtpSubmitted(true);
    } else {
      toast.error("Please enter a 6-digit OTP");
    }
  };

  // ✅ Step 3: Reset Password
  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/reset-password`, {
        email,
        otp,
        newPassword,
      });
      data.success ? toast.success(data.message) : toast.error(data.message);
      if (data.success) navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          p: 5,
          width: "100%",
          maxWidth: 420,
          borderRadius: 4,
          textAlign: "center",
          background: "#fff",
        }}
      >
        {/* Logo */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <img
            src={assets.Glogo}
            alt="Logo"
            height="90"
            width="90"
            style={{ objectFit: "contain" }}
          />
        </Box>

        {/* Step 1: Email */}
        {!isEmailSent && (
          <Box component="form" onSubmit={onSubmitEmail}>
            <Typography variant="h5" fontWeight={600}>
              Reset Password
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              Enter your registered email to receive OTP
            </Typography>

            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <img src={assets.mail_icon} alt="mail" width={22} height={22} />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, py: 1 }}
              type="submit"
            >
              Send OTP
            </Button>
          </Box>
        )}

        {/* Step 2: OTP */}
        {isEmailSent && !isOtpSubmitted && (
          <Box component="form" onSubmit={onSubmitOtp}>
            <Divider sx={{ my: 4 }}>OTP Verification</Divider>
            <Typography variant="body1" sx={{ color: "text.secondary", mb: 2 }}>
              Enter the 6-digit OTP sent to your email
            </Typography>

            <Box
              onPaste={handlePaste}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 3,
              }}
            >
              {Array(6)
                .fill(0)
                .map((_, index) => (
                  <TextField
                    key={index}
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
                    inputRef={(el) => (inputRef.current[index] = el)}
                    onInput={(e) => handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                  />
                ))}
            </Box>

            <Button
              fullWidth
              variant="contained"
              sx={{ py: 1 }}
              type="submit"
            >
              Verify OTP
            </Button>
          </Box>
        )}

        {/* Step 3: New Password */}
        {isEmailSent && isOtpSubmitted && (
          <Box component="form" onSubmit={onSubmitNewPassword}>
            <Divider sx={{ my: 4 }}>Set New Password</Divider>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              Enter your new password below
            </Typography>

            <TextField
              fullWidth
              label="New Password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <img src={assets.lock_icon} alt="lock" width={22} height={22} />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2, py: 1 }}
              type="submit"
            >
              Reset Password
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default ResetPassword;
