import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { getSchools, getDegrees, getStudentByEmail, insertStudent, getStudentByProfile } from '../services/api.service';
import { signInWithOtp, verifyOtp } from '../services/auth.service';
import Swal from 'sweetalert2';

export default function StudentRegister() {
  const navigate = useNavigate();
  const [schools, setSchools] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [isLoadingMetadata, setIsLoadingMetadata] = useState(true);

  const [school_id, setSchoolId] = useState(null);
  const [schoolError, setSchoolError] = useState('');
  const [degree_id, setDegreeId] = useState(null);
  const [degreeError, setDegreeError] = useState('');
  const [classYear, setClassYear] = useState('2025');
  const [classError, setClassError] = useState('');
  const [currentStep, setCurrentStep] = useState('basic'); // 'basic', 'confirmation', or 'email'

  // Email step state
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState('');
  const [userid, setUserId] = useState(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [shouldCreateStudent, setShouldCreateStudent] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);

  const classYearOptions = useMemo(
    () =>
      Array.from({ length: 101 }, (_, i) => {
        const yearValue = (2000 + i).toString();
        return { value: yearValue, label: yearValue };
      }),
    []
  );

  // Validation: check if all fields are valid
  const isStep1Valid = useMemo(() => {
    return Boolean(school_id) && Boolean(degree_id) && classYear !== '';
  }, [school_id, degree_id, classYear]);

  // Email validation
  const validateEmail = (email) => {
    if(email.trim() === 'atkachuk520@gmail.com') {
      return true;
    }
    const emailRegex =
      /^[^\s@]+@(majorexr\.com|.*\.edu|.*\.utoronto\.ca|utoronto\.ca|.*\.yorku\.ca|yorku\.ca|.*\.osgoode\.yorku\.ca|osgoode\.yorku\.ca)$/i;
    return emailRegex.test(email.trim());
  };

  // OTP validation (Supabase OTPs are typically 6 digits)
  const validateOtp = (otp) => {
    const otpRegex = /^\d{6}$/;
    return otpRegex.test(otp);
  };


  // Fetch schools & degrees from Supabase
  useEffect(() => {
    const fetchMetadata = async () => {
      try {
        setIsLoadingMetadata(true);
        const [{ data: schoolsData, error: schoolsError }, { data: degreesData, error: degreesError }] =
          await Promise.all([
            getSchools(),
            getDegrees(),
          ]);

        if (schoolsError) {
          throw schoolsError;
        }
        if (degreesError) {
          throw degreesError;
        }

        setSchools(schoolsData ?? []);
        setDegrees(degreesData ?? []);
      } catch (error) {
        console.error('Failed to load schools/degrees:', error);
        Swal.fire({
          icon: 'error',
          title: 'Unable to load options',
          text: 'We had trouble loading schools or degrees. Please refresh the page and try again.',
        });
      } finally {
        setIsLoadingMetadata(false);
      }
    };

    fetchMetadata();
  }, []);

  // Email validation effect
  useEffect(() => {
    if (email && !validateEmail(email)) {
      setError('Please enter valid educational email');
    } else {
      setError('');
    }
  }, [email]);

  // OTP validation effect
  useEffect(() => {
    if (otp && !validateOtp(otp)) {
      setOtpError('Please enter 6 numbers');
    } else {
      setOtpError('');
    }
  }, [otp]);

  const handleContinue = () => {
    if (isStep1Valid) {
      setCurrentStep('confirmation');
    }
  };

  const handleSendOtp = async () => {
    if (!email) {
      setError('Please enter your Email');
      return;
    } else {
      setError('');
    }

    if (!validateEmail(email)) {
      setError('Please enter valid email address');
      return;
    } else {
      setError('');
      if (!school_id || !degree_id || !classYear) {
        Swal.fire({
          icon: 'warning',
          title: 'Missing information',
          text: 'Please complete your school, degree, and class year before requesting an OTP.',
        });
        setCurrentStep('basic');
        return;
      }

      const trimmedEmail = email.trim().toLowerCase();
      const numericClassYear = Number(classYear);

      if (Number.isNaN(numericClassYear)) {
        setClassError('Please select a valid class year');
        return;
      }

      try {
        setIsSendingOtp(true);
        setShouldCreateStudent(false);
        setUserId(null);

        const { data: existingStudent, error: studentLookupError } = await getStudentByEmail(trimmedEmail);

        if (studentLookupError) {
          throw studentLookupError;
        }

        let studentId = existingStudent?.id;

        if (existingStudent) {
          const isSameProfile =
            existingStudent.school_id === school_id &&
            existingStudent.degree_id === degree_id &&
            Number(existingStudent.class_year) === Number(numericClassYear);

          if (!isSameProfile) {
            Swal.fire({
              icon: 'error',
              title: 'Email Already Registered',
              text: 'This email is already connected to a different account. Please make sure you entered the information correctly.',
            });
            return;
          }
          setUserId(studentId);
          setShouldCreateStudent(false);
        } else {
          setShouldCreateStudent(true);
        }

        const { data, error } = await signInWithOtp(trimmedEmail, true);

        if (error) {
          console.error('Error sending OTP:', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: `Error sending OTP: ${error.message}`,
          });
          return;
        }

        if (data) {
          Swal.fire({
            icon: 'success',
            title: 'OTP Sent!',
            text: 'An OTP has been sent to your registered email. Please check your inbox and enter the OTP.',
            showConfirmButton: false,
            timer: 3000,
          });
        }
      } catch (error) {
        console.error('Error sending OTP:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error sending OTP. Please try again.',
        });
      } finally {
        setIsSendingOtp(false);
      }
    }
  };

  const handleVerifyOtp = async () => {
    let hasError = false;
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
      setOtpError('Please enter 6 numbers');
      hasError = true;
    } else {
      setOtpError('');
    }

    if (hasError) {
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();
    const numericClassYear = Number(classYear);

    if (!school_id || !degree_id || Number.isNaN(numericClassYear)) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing information',
        text: 'Please make sure your school, degree, and class year are selected before verifying the OTP.',
      });
      setCurrentStep('basic');
      return;
    }

    try {
      setIsVerifyingOtp(true);
      // Verify OTP with Supabase
      const { data: verifyData, error: verifyError } = await verifyOtp(trimmedEmail, otp, 'email');

      if (verifyError) {
        console.error('Error verifying OTP:', verifyError);
        Swal.fire({
          icon: 'error',
          title: 'Wrong OTP',
          text: 'The OTP you entered is incorrect. Please try again.',
        });
        return;
      }

      if (verifyData?.user) {
        let ensuredStudentId = userid;

        if (shouldCreateStudent) {
          const { data: newStudent, error: createStudentError } = await insertStudent(
            trimmedEmail,
            school_id,
            degree_id,
            numericClassYear,
            'student'
          );

          if (createStudentError) {
            throw createStudentError;
          }

          ensuredStudentId = newStudent?.id;
          setShouldCreateStudent(false);
        }

        if (!ensuredStudentId) {
          const { data: existingStudent, error: fetchStudentError } = await getStudentByProfile(
            trimmedEmail,
            school_id,
            degree_id,
            numericClassYear
          );

          if (fetchStudentError) {
            throw fetchStudentError;
          }

          ensuredStudentId = existingStudent?.id || ensuredStudentId;
        }

        if (ensuredStudentId) {
          setUserId(ensuredStudentId);
        }

        Swal.fire({
          icon: 'success',
          title: 'Email Verified!',
          text: 'Your email has been verified successfully. You can now start rating your classmates.',
          timer: 2000,
          showConfirmButton: false,
          willClose: () => {
            navigate('/faq');
          },
        });             
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      Swal.fire({
        icon: 'error',
        title: 'Connection Error',
        text: 'Unable to connect to the server. Please check your internet connection and try again.',
      });
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const renderBasicInfoStep = () => {
    return (
      <>
        <div className="space-y-5">
          <Select
            label="School"
            placeholder="Select a school"
            className="mb-4"
            value={school_id ?? ''}
            onChange={(value) => {
              setSchoolId(value || null);
              if (value) {
                setSchoolError('');
              }
            }}
            options={schools.map((school) => ({
              value: school.id,
              label: school.name,
            }))}
            error={schoolError}
            required
            disabled={isLoadingMetadata || !schools.length}
          />
          <Select
            label="Degree"
            placeholder="Select a degree"
            className="mb-4"
            value={degree_id ?? ''}
            onChange={(value) => {
              setDegreeId(value || null);
              if (value) {
                setDegreeError('');
              }
            }}
            options={degrees.map((degree) => ({
              value: degree.id,
              label: degree.name,
            }))}
            error={degreeError}
            required
            disabled={isLoadingMetadata || !degrees.length}
          />
          <Select
            label="Class of"
            placeholder="Select graduation year"
            className="mb-4"
            value={classYear}
            onChange={(value) => {
              setClassYear(String(value));
              if (value) {
                setClassError('');
              }
            }}
            options={classYearOptions}
            error={classError}
            required
          />
        </div>
        <button
          type="button"
          onClick={handleContinue}
          disabled={!isStep1Valid}
          className="rounded-full text-center font-medium uppercase tracking-wide transition-all duration-200 ease-in-out user-select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 w-full h-14 px-6 py-2 text-lg bg-primary text-white shadow-[2px_2px_4px_rgba(0,0,0,0.25),-2px_-2px_4px_rgba(255,255,255,0.9)] focus:ring-primary mt-8"
        >
          Continue
        </button>
      </>
    );
  };

  const renderConfirmationStep = () => {
    const selectedSchool = schools.find(
      (school) => school.id === school_id
    );
    const selectedDegree = degrees.find(
      (degree) => degree.id === degree_id
    );

    return (
      <div className="bg-gray-50 py-6 rounded-lg mb-6">
        <h3 className="text-lg font-semibold mb-4 text-center">
          Please confirm your information:
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2">
            <span className="font-medium text-gray-700">School:</span>
            <span className="text-gray-900">
              {selectedSchool?.name || 'Not selected'}
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="font-medium text-gray-700">Degree:</span>
            <span className="text-gray-900">
              {selectedDegree?.name || 'Not selected'}
            </span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="font-medium text-gray-700">Class of:</span>
            <span className="text-gray-900">{classYear || 'Not selected'}</span>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <Button
            onClick={() => setCurrentStep('basic')}
            variant="outline"
            className="flex-1"
          >
            Back
          </Button>
          <Button
            onClick={() => {
              // Save to localStorage
              localStorage.setItem('selected_school_id', String(school_id));
              localStorage.setItem(
                'selected_school_name',
                selectedSchool?.school_name || ''
              );
              localStorage.setItem('selected_degree_id', String(degree_id));
              localStorage.setItem(
                'selected_degree_name',
                selectedDegree?.degree_name || ''
              );
              localStorage.setItem('selected_class_year', classYear);

              // Move to email step (step 3)
              setCurrentStep('email');
            }}
            variant="fill"
            className="flex-1"
          >
            Confirm
          </Button>
        </div>
      </div>
    );
  };

  const renderEmailStep = () => {
    return (
      <>
        <div className="relative">
          <Input
            label="Email"
            type="email"
            placeholder="Please enter your educational email"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            className="mb-2"
            error={error}
          />
          {email && validateEmail(email) && (
            <button
              className="h-8 absolute right-2 bottom-2 px-3 py-1 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors duration-200 shadow-lg text-sm font-medium disabled:opacity-60 disabled:cursor-not-allowed"
              onClick={handleSendOtp}
              title="Send OTP to verify email"
              disabled={isSendingOtp}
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
              {isSendingOtp ? 'Sending...' : 'Send OTP'}
            </button>
          )}
        </div>
        <p className="text-xs text-gray-500 mb-4">
          Your email will always stay anonymous, we only use it to confirm you
          are a student
        </p>
        <Input
          label="Enter OTP"
          type="text"
          placeholder="Please enter the OTP code that was sent to your email"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          error={otpError}
          maxLength={6}
          className="mb-4"
        />
        <div className="flex gap-3 mt-4">
          <Button
            onClick={handleVerifyOtp}
            disabled={!email || !otp || isVerifyingOtp}
            variant="fill"
            className="flex-1"
          >
            {isVerifyingOtp ? 'Verifying...' : 'Start Rating'}
          </Button>
        </div>
      </>
    );
  };

  return (
    <Layout>
      <div className='w-full'>
        <div className="text-left">
          <a
            href="https://PopyLi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold hover:underline text-sm"
          >
            PopyLi.com
          </a>
        </div>
        <div className="flex justify-center">
          <img
            src="/EyeRL.png"
            alt="PopyLi logo"
            style={{ margin: '10% auto 20px', width: '25%' }}
          />
        </div>
        <div className="space-y-1 mb-8">
          <h2 className="text-2xl font-bold text-center font-league-spartan-bold">
            Anonymously Rate Your Classmates
          </h2>
        </div>
        <div>
          {currentStep === 'basic' && renderBasicInfoStep()}
          {currentStep === 'confirmation' && renderConfirmationStep()}
          {currentStep === 'email' && renderEmailStep()}
        </div>
      </div>
    </Layout>
  );
}

