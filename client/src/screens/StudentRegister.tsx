import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { text } from '../text';
import { hooks } from '../hooks';
import { utils } from '../utils';
import { svg } from '../assets/svg';
import { theme } from '../constants';
import { components } from '../components';
import axios from 'axios';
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
  const [userid, setUserid] = useState<number>();
  const [schools, setSchools] = useState<School[]>([]);
  const [school_id, setSchoolId] = useState<number | null>(null);
  const [schoolError, setSchoolError] = useState<string>('');
  const [rememberMe, setRememberMe] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState('');

  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');

  const [token, settoken] = useState<number | null>(null);


  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@(majorexr\.com|.*\.edu)$/;
    return emailRegex.test(email);
  };

  useEffect(() => {
    if (email && !validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    } else {
      setError('');
    }

  }, [email]);


  useEffect(() => {
    if (otp && !validateOtp(otp)) {
      setOtpError('Please enter a valid OTP');
    } else {
      setOtpError('');
    }
  }, [otp]);

  const validateOtp = (otp: string): boolean => {
    const otpRegex = /^\d{4}$/;
    return otpRegex.test(otp);
  };


  const handleClick = () => {
    setStatus(true);
  }

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };

    scrollToTop();
  }, [pathname]);

  const renderImageBackground = (): JSX.Element => {
    return <components.Background version={1} />;
  };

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
        <h2>Anonymously Rank
          Your Peers</h2>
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
          const response = await axios.post('https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/sendotp/', {
            email,
          });

          if (response.data.success) {

            Swal.fire({
              icon: 'success',
              title: 'OTP Sent!',
              text: 'An OTP has been sent to your registered email. Please check your inbox and enter the OTP.',
              showConfirmButton: false, // Hides the OK button
              timer: 3000, // Auto-close after 3 seconds (optional)
            });
            console.log(response.data.user_id);
            setUserid(response.data.user_id);

          } else {
            // alert('Failed to send OTP!');
          }
        } catch (error) {
          console.error('Error sending OTP:', error);
          // alert('Your account has been deactivated by the Admin.');
        }
      };
    }

    const fetchSchools = async () => {
      try {
        const response = await axios.get('https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/getschoollist/');

        setSchools(response.data.schools);
        console.log('check Name', response.data.schools.school_name);
        console.log('check', response.data.schools_id);
      } catch (error) {
        console.error('Error fetching schools:', error);
      }
    };

    return (
      <>
        <div className='custom-block choose_box' onClick={fetchSchools}>
          <div className='chooseInner_box'>
            <div className='lable_box' >School</div>
            <select
              name="school"
              id="school"
              className="option_area"
              onChange={(e) => {
                const selectedSchoolId = Number(e.target.value);
                setSchoolId(selectedSchoolId);

                if (selectedSchoolId) {
                  setSchoolError('');
                }
              }}
            >
              <option value="">Select a school</option>
              {schools.map((data) => (
                <option key={data.school_id} value={data.school_id}>
                  {data.school_name}
                </option>
              ))}
            </select>
          </div>
        </div>
        {schoolError && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{schoolError}</p>}
        <div className='custom-block choose_box' >
          <div className='chooseInner_box'>
            <div className='lable_box' >Email</div>
            <input type="text" className="option_area"
              placeholder='Please enter your educational email'
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
        {error && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{error}</p>}

        <div>
          <button className='verify_email' onClick={() => { handleSendOtp(); handleClick(); }}  >Verify email</button>
        </div>
        <div>
          <div>
            <div>
              <p style={{ fontSize: "12px", margin: "12px" }}>
                <span style={{ color: "red", marginRight: "5px" }}>Note </span>
                We only
                use your email to verify your
                student status. All information you
                provide within the app remains
                completely anonymous and will
                never be shared with third parties.
                For more details, please visit our
                website at Eye-RL.com for more
                info
              </p>
            </div>
          </div>
        </div>
        {status == true && (
          <div className='custom-block choose_box' >
            <div className='chooseInner_box'>

              <div className='lable_box' >Enter OTP</div>
              <input type="text" className="option_area"
                placeholder='Please enter the OTP code that was sent to your email'
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
          </div>
        )}

        {otpError && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{otpError}</p>}
      </>
    );
  };

  const renderRemForgot = (): JSX.Element => {
    return (
      <div style={{ ...utils.rowCenterSpcBtw(), marginBottom: 30 }}>
        <div
          style={{
            cursor: 'pointer',
            userSelect: 'none',
            ...utils.rowCenterSpcBtw(),
          }}
          onClick={() => {
            setRememberMe(!rememberMe);

            if (!rememberMe) {
              setErrorMessage('');
            }
          }}
        >
          <div
            style={{
              width: 18,
              height: 18,
              borderRadius: 4,
              ...utils.flexCenter(),
              border: `1px solid ${theme.colors.bodyTextColor}`,
            }}
          >
            {rememberMe && <svg.InputCheckSvg />}
          </div>
          <text.T16 style={{ marginLeft: 12 }}>
            I accept all the
            <a href={"/privacy"} className='anchor_btns'>
              Privacy Policy
            </a>
            <span>&</span>
            <a href={"/privacy"} className='anchor_btns'>
              Terms & Conditions
            </a>

            {errorMessage && (
              <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>
                {errorMessage}
              </p>
            )}
          </text.T16>
        </div>
      </div>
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
        setError('Please enter a valid email address');
        hasError = true;
      } else {
        setError('');
      }

      if (!rememberMe) {
        setErrorMessage('Please accept the Privacy, Security, and Legal terms to proceed.');
      } else {
        setErrorMessage('');
      }

      if (!otp) {
      } else if (!validateOtp(otp)) {
        setOtpError('Please enter a valid OTP');
      } else {
        setOtpError('');
      }

      if (hasError) {
        return;
      }

      try {
        const response = await axios.post(
          "https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/login",
          {
            school_id,
            email,
            otp,
            token,
          }
        );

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
          const school_id = response.data.school_id;
          const expiryTime = new Date().getTime() + 60 * 60 * 1000;

          localStorage.setItem("userid", userid ? String(userid) : "");
          localStorage.setItem("schoolid", school_id ? String(school_id) : "");
          localStorage.setItem("token", token ? String(token) : "");
          localStorage.setItem("tokenExpiry", expiryTime.toString());

          if (rememberMe) {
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
          }
        } else {
          alert("OTP is not Correct");
        }
      } catch (error) {
        console.error("Error verifying OTP:", error);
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
      <components.Button
        title="Start Ranking"
        onClick={handleVerifyOtp}
        style={{
          marginBottom: 20,
          backgroundColor: school_id && email && otp && rememberMe ? "#180c37" : "gray", // Blue when enabled, gray when disabled
          cursor: school_id && email && otp && rememberMe ? "pointer" : "not-allowed",
          opacity: school_id && email && otp && rememberMe ? 1 : 0.6,
          pointerEvents: school_id && email && otp && rememberMe ? "auto" : "none",
        }}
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
        {renderRemForgot()}
        {renderButton()}

      </main>
    );
  };

  return (
    <>
      {renderImageBackground()}
      {renderContent()}
    </>
  );
};
