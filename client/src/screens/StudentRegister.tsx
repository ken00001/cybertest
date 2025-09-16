import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { text } from '../text';
import { hooks } from '../hooks';
import { utils } from '../utils';
import Button from '../components/Button';
import TextField from '../components/TextField';
import Select from '../components/Select';
import { apiService } from '../config/api';
import Swal from 'sweetalert2';
import "./StudentRegister.css"

interface School {
  school_name: string;
  school_id: number;
  id: number;
}

export const StudentRegister: React.FC = () => {
  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const [status, setStatus] = useState(false);
  const [error, setError] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [userid, setUserId] = useState<number>();
  const [schools, setSchools] = useState<School[]>([]);
  const [school_id, setSchoolId] = useState<number | null>(null);
  const [schoolError, setSchoolError] = useState<string>('');

  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  const [token, setToken] = useState<number | null>(null);


  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@(majorexr\.com|.*\.edu|.*\.utoronto\.ca|utoronto\.ca|.*\.osgoode\.yorku\.ca|osgoode\.yorku\.ca)$/;
    return emailRegex.test(email);
  };

  useEffect(() => {
    if (email && !validateEmail(email)) {
      setError('Please enter valid educational email');
      return;
    } else {
      setError('');
    }

  }, [email]);


  useEffect(() => {
    if (otp && !validateOtp(otp)) {
      setOtpError('Please enter 4 numbers');
    } else {
      setOtpError('');
    }
  }, [otp]);

  const validateOtp = (otp: string): boolean => {
    const otpRegex = /^\d{4}$/;
    return otpRegex.test(otp);
  };

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };

    scrollToTop();
  }, [pathname]);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const response = await apiService.getSchools();
        setSchools(response.data.schools);
      } catch (error) {
        console.error('Error fetching schools:', error);
      }
    };

    fetchSchools();
  }, []);

  const renderLogo = (): JSX.Element => {
    return (
      <img
        src={require('../assets/other/EyeRL.png')}
        alt='logo'
        style={{
          margin: '0 auto',
          marginBottom: 20,
          marginTop: '10%',
          width: utils.clcPercentage(200, 50),
        }}
      />
    );
  };

  const renderTitle = (): JSX.Element => {
    return (
      <text.H1
        style={{
          textTransform: 'capitalize',
          textAlign: 'center',
          marginBottom: 14,
          color: '#180C37',
        }}
      >
        <h2 className="text-2xl font-bold text-center">Anonymously Rate Your Classmates</h2>
      </text.H1>
    );
  };



  const renderInputFields = (): JSX.Element => {
    const handleSendOtp = async () => {
      if (!school_id) {
        setSchoolError('Please select a school');
        return;
      } else {
        setSchoolError('');
      }

      if (!email) {
        setError('Please enter your Email');
        return;
      } else {
        setError('');
      }

      if (!validateEmail(email)) {
        setError('Please enter valid email address');
        return;
      }
      else {
        setError('');
        try {
          const response = await apiService.sendOtp({
            email,
          });

          if (response.data.key == 5) {
            Swal.fire({
              icon: 'error',
              title: 'Account Deactivated',
              text: 'Your account has been deactivated by admin. Please contact support.',
              showConfirmButton: true,
              confirmButtonText: 'OK'
            });
            return;
          }

          if (response.data.success) {
            setStatus(true);
            Swal.fire({
              icon: 'success',
              title: 'OTP Sent!',
              text: 'An OTP has been sent to your registered email. Please check your inbox and enter the OTP.',
              showConfirmButton: false,
              timer: 3000,
            });
            setUserId(response.data.user_id);

          }
        } catch (error) {
          console.error('Error sending OTP:', error);
        }
      };
    }

    return (
      <>
        <Select
          label="School"
          placeholder="Select a school"
          className='mb-4'
          value={school_id || ""}
          onChange={(value) => {
            const selectedSchoolId = Number(value);
            setSchoolId(selectedSchoolId);
            if (selectedSchoolId) {
              setSchoolError('');
              
              // Save school selection to localStorage
              localStorage.setItem("selected_school_id", String(selectedSchoolId));
              
              // Save school name for display purposes
              const selectedSchool = schools.find(school => school.school_id === selectedSchoolId);
              if (selectedSchool) {
                localStorage.setItem("selected_school_name", selectedSchool.school_name);
              }
            }
          }}
          options={schools.map((school) => ({
            value: school.school_id,
            label: school.school_name
          }))}
          error={schoolError}
          required
        />
        <div className="relative">
          <TextField
            label="Email"
            placeholder="Please enter your educational email"
            value={email}
            onChange={(value) => setEmail(value)}
            className='mb-4'
            error={error}
          />
          {email && validateEmail(email) && (
            <button
              className='h-8 absolute right-2 bottom-2 px-3 py-1 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors duration-200 shadow-lg text-sm font-medium'
              onClick={handleSendOtp}
              title="Send OTP to verify email"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Send OTP
            </button>
          )}
        </div >
        {status == true && (
          <TextField
            label="Enter OTP"
            placeholder="Please enter the OTP code that was sent to your email"
            value={otp}
            onChange={(value) => setOtp(value)}
            error={otpError}
            maxLength={4}
            type="text"
            className='mb-4'
          />
        )}
      </>
    );
  };

  const renderButton = (): JSX.Element => {
    const handleVerifyOtp = async () => {
      let hasError = false;
      if (!school_id) {
        setSchoolError('Please select a school');
        hasError = true;
      } else {
        setSchoolError('');
      }

      if (!email) {
        setError('Please enter your Email');
        hasError = true;
      } else if (!validateEmail(email)) {
        setError('Please enter valid educational email');
        hasError = true;
      } else {
        setError('');
      }

      if (!validateOtp(otp)) {
        setOtpError('Please enter 4 numbers');
      } else {
        setOtpError('');
      }

      if (hasError) {
        return;
      }

      try {
        const response = await apiService.login({
          school_id,
          email,
          otp,
          token,
        });

        if (response.data.key == "otp") {
          Swal.fire({
            icon: 'error',
            title: 'Wrong OTP!',
            text: 'The OTP you entered is incorrect. Please try again.',
            showConfirmButton: false,
            timer: 3000,
          });
          return;
        }

        if (response.data.success) {
          const token = response.data.token;
          setToken(token);
          const expiryTime = new Date().getTime() + 60 * 60 * 1000;

          localStorage.setItem("userid", userid ? String(userid) : "");
          localStorage.setItem("token", token ? String(token) : "");
          localStorage.setItem("tokenExpiry", expiryTime.toString());
          localStorage.setItem("selected_school_id", school_id ? String(school_id) : "");
          
          // Store school name for display purposes
          const selectedSchool = schools.find(school => school.school_id === school_id);
          if (selectedSchool) {
            localStorage.setItem("selected_school_name", selectedSchool.school_name);
          }

          Swal.fire({
            icon: 'success',
            title: 'Email Verified Successfully!',
            text: 'Your email has been verified.',
            showConfirmButton: false,
            timer: 1000,
            willClose: () => {
              navigate("/student-home");
            }
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: response.data.msg || 'An error occurred during login. Please try again.',
            showConfirmButton: true,
            confirmButtonText: 'OK'
          });
        }
      } catch (error) {
        console.error("Error verifying OTP:", error);
        Swal.fire({
          icon: 'error',
          title: 'Connection Error',
          text: 'Unable to connect to the server. Please check your internet connection and try again.',
          showConfirmButton: true,
          confirmButtonText: 'OK'
        });
      }
    };

    const checkTokenExpiry = () => {
      const token = localStorage.getItem("token");
      const expiryTime = localStorage.getItem("tokenExpiry");

      if (token && expiryTime) {
        if (new Date().getTime() > Number(expiryTime)) {
          console.log("Token expired. Removing from localStorage.");
          localStorage.removeItem("token");
          localStorage.removeItem("tokenExpiry");
          return null;
        }
        return token;
      }
      return null;
    };

    window.addEventListener("load", () => {
      checkTokenExpiry();
    });

    return (
      <Button
        title="Start Ranking"
        onClick={handleVerifyOtp}
        disabled={!school_id || !email || !otp}
        fullWidth
        variant='fill'
      />
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <main
        style={{ paddingBottom: 0 }}
        className='container'
      >
        {renderLogo()}
        {renderTitle()}
        {renderInputFields()}
        {renderButton()}

      </main>
    );
  };

  return (
    <>
      {renderContent()}
    </>
  );
};
