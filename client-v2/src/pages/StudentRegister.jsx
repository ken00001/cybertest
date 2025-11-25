import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import { apiService } from '../services/api.service';

export default function StudentRegister() {
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState('basic'); // 'basic', 'confirmation', or 'email'
  const [schools, setSchools] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [schoolId, setSchoolId] = useState(null);
  const [degreeId, setDegreeId] = useState(null);
  const [classYear, setClassYear] = useState('2025');
  
  const [schoolError, setSchoolError] = useState('');
  const [degreeError, setDegreeError] = useState('');
  const [classError, setClassError] = useState('');
  
  // Email verification state
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [userId, setUserId] = useState(null);
  
  // Modal state
  const [modal, setModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'success',
  });

  // Fetch schools and degrees on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [schoolsResponse, degreesResponse] = await Promise.all([
          apiService.getSchools(),
          apiService.getDegrees(),
        ]);
        
        setSchools(schoolsResponse.data?.schools || []);
        setDegrees(degreesResponse.data?.degree || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    
    fetchData();
  }, []);

  const validateForm = () => {
    let isValid = true;

    if (!schoolId) {
      setSchoolError('Please select a school');
      isValid = false;
    } else {
      setSchoolError('');
    }

    if (!degreeId) {
      setDegreeError('Please select a degree');
      isValid = false;
    } else {
      setDegreeError('');
    }

    if (!classYear) {
      setClassError('Please select a class year');
      isValid = false;
    } else {
      setClassError('');
    }

    return isValid;
  };

  const handleContinue = () => {
    if (validateForm()) {
      setCurrentStep('confirmation');
    }
  };

  const validateEmail = (email) => {
    const emailRegex =
      /^[^\s@]+@(majorexr\.com|.*\.edu|.*\.utoronto\.ca|utoronto\.ca|.*\.yorku\.ca|yorku\.ca|.*\.osgoode\.yorku\.ca|osgoode\.yorku\.ca)$/i;
    return emailRegex.test(email.trim());
  };

  const validateOtp = (otp) => {
    const otpRegex = /^\d{4}$/;
    return otpRegex.test(otp);
  };

  useEffect(() => {
    if (email && !validateEmail(email)) {
      setEmailError('Please enter valid educational email');
    } else {
      setEmailError('');
    }
  }, [email]);

  useEffect(() => {
    if (otp && !validateOtp(otp)) {
      setOtpError('Please enter 4 numbers');
    } else {
      setOtpError('');
    }
  }, [otp]);

  const handleConfirm = () => {
    // Store selections in localStorage
    const selectedSchool = schools.find(s => s.school_id === schoolId);
    const selectedDegree = degrees.find(d => d.degree_id === degreeId);
    
    localStorage.setItem('selected_school_id', String(schoolId));
    localStorage.setItem('selected_degree_id', String(degreeId));
    localStorage.setItem('selected_class_year', classYear);
    
    if (selectedSchool) {
      localStorage.setItem('selected_school_name', selectedSchool.school_name);
    }
    if (selectedDegree) {
      localStorage.setItem('selected_degree_name', selectedDegree.degree_name);
    }
    
    // Move to email verification step
    setCurrentStep('email');
  };

  const handleSendOtp = async () => {
    if (!email) {
      setEmailError('Please enter your Email');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter valid educational email');
      return;
    }

    setEmailError('');

    try {
      const response = await apiService.sendOtp({
        email,
        school_id: schoolId,
        degree_id: degreeId,
        class_year: classYear,
      });

      if (response.data.key === 5) {
        setModal({
          isOpen: true,
          title: 'Account Deactivated',
          message: 'Your account has been deactivated by admin. Please contact support.',
          type: 'error',
        });
        return;
      }

      if (response.data.key === 6) {
        setModal({
          isOpen: true,
          title: 'Email Already Registered',
          message: 'This email is already connected to a different account. Please make sure you entered the information correctly.',
          type: 'error',
        });
        return;
      }

      if (response.data.success) {
        setOtpSent(true);
        setUserId(response.data.user_id);
        const successModal = {
          isOpen: true,
          title: 'OTP Sent!',
          message: 'An OTP has been sent to your registered email. Please check your inbox and enter the OTP.',
          type: 'success',
        };
        setModal(successModal);
        // Auto-close after 3 seconds
        setTimeout(() => {
          setModal({ ...successModal, isOpen: false });
        }, 3000);
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      setModal({
        isOpen: true,
        title: 'Error',
        message: 'Error sending OTP. Please try again.',
        type: 'error',
      });
    }
  };

  const handleVerifyOtp = async () => {
    let hasError = false;

    if (!email) {
      setEmailError('Please enter your Email');
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError('Please enter valid educational email');
      hasError = true;
    } else {
      setEmailError('');
    }

    if (!validateOtp(otp)) {
      setOtpError('Please enter 4 numbers');
      hasError = true;
    } else {
      setOtpError('');
    }

    if (hasError) {
      return;
    }

    try {
      const response = await apiService.login({
        school_id: schoolId,
        degree_id: degreeId,
        class_year: classYear,
        email,
        otp,
        token: null,
      });

      if (response.data.key === 'otp') {
        setModal({
          isOpen: true,
          title: 'Wrong OTP!',
          message: 'The OTP you entered is incorrect. Please try again.',
          type: 'error',
        });
        return;
      }

      if (response.data.success) {
        const token = response.data.token;
        const expiryTime = new Date().getTime() + 60 * 60 * 1000;

        // Clear OTP after successful login
        setOtp('');
        setOtpError('');

        localStorage.setItem('userid', userId ? String(userId) : '');
        localStorage.setItem('token', token ? String(token) : '');
        localStorage.setItem('tokenExpiry', expiryTime.toString());
        localStorage.setItem('selected_school_id', schoolId ? String(schoolId) : '');
        localStorage.setItem('selected_degree_id', degreeId ? String(degreeId) : '');
        localStorage.setItem('selected_class_year', classYear);
        localStorage.setItem('year', classYear);

        // Store names for display purposes
        const selectedSchool = schools.find(s => s.school_id === schoolId);
        const selectedDegree = degrees.find(d => d.degree_id === degreeId);
        if (selectedSchool) {
          localStorage.setItem('selected_school_name', selectedSchool.school_name);
        }
        if (selectedDegree) {
          localStorage.setItem('selected_degree_name', selectedDegree.degree_name);
        }

        setModal({
          isOpen: true,
          title: 'Email Verified Successfully!',
          message: 'Your email has been verified.',
          type: 'success',
        });
        
        // Navigate after a short delay
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
        setModal({
          isOpen: true,
          title: 'Login Failed',
          message: response.data.msg || 'An error occurred during login. Please try again.',
          type: 'error',
        });
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      setModal({
        isOpen: true,
        title: 'Connection Error',
        message: 'Unable to connect to the server. Please check your internet connection and try again.',
        type: 'error',
      });
    }
  };

  // Generate class year options (2000-2100)
  const classYearOptions = Array.from({ length: 101 }, (_, i) => 2000 + i).map(year => ({
    value: year.toString(),
    label: year.toString(),
  }));

  const selectedSchool = schools.find(s => s.school_id === schoolId);
  const selectedDegree = degrees.find(d => d.degree_id === degreeId);

  const renderBasicStep = () => (
    <>
      {/* Form Fields */}
      <div className="mt-8 space-y-4">
        <Select
          label="School"
          placeholder="Select a school"
          value={schoolId || ''}
          onChange={(value) => {
            setSchoolId(Number(value));
            setSchoolError('');
          }}
          options={schools.map(school => ({
            value: school.school_id,
            label: school.school_name,
          }))}
          error={schoolError}
          required
        />

        <Select
          label="Degree"
          placeholder="Select a degree"
          value={degreeId || ''}
          onChange={(value) => {
            setDegreeId(Number(value));
            setDegreeError('');
          }}
          options={degrees.map(degree => ({
            value: degree.degree_id,
            label: degree.degree_name,
          }))}
          error={degreeError}
          required
        />

        <Select
          label="Class of"
          placeholder="Select graduation year"
          value={classYear}
          onChange={(value) => {
            setClassYear(String(value));
            setClassError('');
          }}
          options={classYearOptions}
          error={classError}
          required
        />
      </div>

      {/* Continue Button */}
      <div className="mt-6">
        <Button
          onClick={handleContinue}
          disabled={!schoolId || !degreeId || !classYear}
          fullWidth
          variant="fill"
        >
          Continue
        </Button>
      </div>
    </>
  );

  const renderConfirmationStep = () => (
    <>
      {/* Confirmation Card */}
      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold mb-6 text-center text-gray-900">
          Please confirm your information:
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">School:</span>
            <span className="text-gray-900 font-semibold">
              {selectedSchool?.school_name || 'Not selected'}
            </span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">Degree:</span>
            <span className="text-gray-900 font-semibold">
              {selectedDegree?.degree_name || 'Not selected'}
            </span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">Class of:</span>
            <span className="text-gray-900 font-semibold">
              {classYear || 'Not selected'}
            </span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3 mt-6">
          <Button
            onClick={() => setCurrentStep('basic')}
            variant="outline"
            className="flex-1"
          >
            Back
          </Button>
          <Button
            onClick={handleConfirm}
            variant="fill"
            className="flex-1"
          >
            Confirm
          </Button>
        </div>
      </div>
    </>
  );

  const renderEmailStep = () => (
    <>
      {/* Email Field */}
      <div className="mt-8 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
            <span className="text-red-500 ml-1">*</span>
          </label>
          <div className="relative">
            <input
              type="email"
              placeholder="Please enter your educational email"
              value={email}
              onChange={(e) => setEmail(e.target.value.trim())}
              className={`
                w-full h-[60px] px-5 py-2 pr-32 bg-gray-50 border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
                ${emailError ? 'border-red-500' : ''}
              `}
            />
            {email && validateEmail(email) && (
              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 h-8 px-3 py-1 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors duration-200 shadow-lg text-sm font-medium"
                onClick={handleSendOtp}
                title="Send OTP to verify email"
                type="button"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-1"
                >
                  <path
                    d="M22 2L11 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 2L15 22L11 13L2 9L22 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Send OTP
              </button>
            )}
          </div>
          {emailError && (
            <p className="mt-1 text-sm text-red-500">{emailError}</p>
          )}
          <p className="text-xs text-gray-500 mt-2">
            Your email will always stay anonymous, we only use it to confirm you are a student
          </p>
        </div>

        {/* OTP Field */}
        <Input
          label="Enter OTP"
          placeholder="Please enter the OTP code that was sent to your email"
          value={otp}
          onChange={(value) => setOtp(value)}
          error={otpError}
          maxLength={4}
          type="text"
          required
        />
      </div>

      {/* Start Rating Button */}
      <div className="mt-6">
        <Button
          onClick={handleVerifyOtp}
          disabled={!email || !otp || !validateEmail(email) || !validateOtp(otp)}
          fullWidth
          variant="fill"
        >
          Start Rating
        </Button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header with PopyLi.com link */}
        <div className="text-left">
          <a
            href="https://PopyLi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-600 font-semibold hover:underline text-sm"
          >
            PopyLi.com
          </a>
        </div>

        {/* Logo */}
        <div className="flex justify-center">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-400 via-blue-400 to-purple-500 rounded-xl flex items-center justify-center mb-4 shadow-lg">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900">PopyLi</h1>
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            Anonymously Rate Your Classmates
          </h2>
        </div>

        {/* Conditional Rendering based on step */}
        {currentStep === 'basic' && renderBasicStep()}
        {currentStep === 'confirmation' && renderConfirmationStep()}
        {currentStep === 'email' && renderEmailStep()}
      </div>

      {/* Modal */}
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
    </div>
  );
}

