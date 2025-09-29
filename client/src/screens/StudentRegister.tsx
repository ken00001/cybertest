import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { text } from "../text";
import { hooks } from "../hooks";
import { utils } from "../utils";
import { components } from "../components";
import Button from "../components/Button";
import TextField from "../components/TextField";
import Select from "../components/Select";
import { apiService } from "../config/api";
import Swal from "sweetalert2";
import "./StudentRegister.css";

interface School {
  school_name: string;
  school_id: number;
  id: number;
}

interface Degree {
  degree_name: string;
  degree_id: number;
}

export const StudentRegister: React.FC = () => {
  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const [status, setStatus] = useState(false);
  const [error, setError] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [userid, setUserId] = useState<number>();
  const [schools, setSchools] = useState<School[]>([]);
  const [school_id, setSchoolId] = useState<number | null>(null);
  const [schoolError, setSchoolError] = useState<string>("");

  // New state for degree and class
  const [degrees, setDegrees] = useState<Degree[]>([]);
  const [degree_id, setDegreeId] = useState<number | null>(null);
  const [degreeError, setDegreeError] = useState<string>("");
  const [classYear, setClassYear] = useState<string>("2025");
  const [classError, setClassError] = useState<string>("");

  // Form step management
  const [currentStep, setCurrentStep] = useState<
    "basic" | "confirmation" | "email"
  >("basic");

  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");

  const [token, setToken] = useState<number | null>(null);

  // Terms and conditions state
  const [showTerms, setShowTerms] = useState(false);

  const handleTermsAgree = () => {
    // Mark that user has agreed to terms (user-specific)
    localStorage.setItem(`termsAgreed_${userid}`, "true");
    setShowTerms(false);
    navigate("/faq");
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex =
      /^[^\s@]+@(majorexr\.com|.*\.edu|.*\.utoronto\.ca|utoronto\.ca|.*\.yorku\.ca|yorku\.ca|.*\.osgoode\.yorku\.ca|osgoode\.yorku\.ca)$/i;
    return emailRegex.test(email.trim());
  };

  useEffect(() => {
    if (email && !validateEmail(email)) {
      setError("Please enter valid educational email");
      return;
    } else {
      setError("");
    }
  }, [email]);

  useEffect(() => {
    if (otp && !validateOtp(otp)) {
      setOtpError("Please enter 4 numbers");
    } else {
      setOtpError("");
    }
  }, [otp]);

  const validateOtp = (otp: string): boolean => {
    const otpRegex = /^\d{4}$/;
    return otpRegex.test(otp);
  };

  const validateClassYear = (year: string): boolean => {
    const yearNum = parseInt(year);
    return yearNum >= 2000 && yearNum <= 2100;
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
        setSchools(response.data?.schools || []);
      } catch (error) {
        console.error("Error fetching schools:", error);
        setSchools([]);
      }
    };

    const fetchDegrees = async () => {
      try {
        const response = await apiService.getDegrees();
        setDegrees(response.data?.degree || []);
      } catch (error) {
        console.error("Error fetching degrees:", error);
        setDegrees([]);
      }
    };

    fetchSchools();
    fetchDegrees();
  }, []);

  useEffect(() => {
    if (classYear && !validateClassYear(classYear)) {
      setClassError("Please enter a valid class year (2000-2100)");
    } else {
      setClassError("");
    }
  }, [classYear]);

  const renderLogo = (): JSX.Element => {
    return (
      <img
        src={require("../assets/other/EyeRL.png")}
        alt="logo"
        style={{
          margin: "0 auto",
          marginBottom: 20,
          marginTop: "10%",
          width: utils.clcPercentage(200, 50),
        }}
      />
    );
  };

  const renderTitle = (): JSX.Element => {
    return (
      <text.H1
        style={{
          textTransform: "capitalize",
          textAlign: "center",
          marginBottom: 14,
          color: "#180C37",
        }}
      >
        <h2 className="text-2xl font-bold text-center">
          Anonymously Rate Your Classmates
        </h2>
      </text.H1>
    );
  };

  const renderBasicInfoFields = (): JSX.Element => {
    return (
      <>
        <Select
          label="School"
          placeholder="Select a school"
          className="mb-4"
          value={school_id || ""}
          onChange={(value) => {
            const selectedSchoolId = Number(value);
            setSchoolId(selectedSchoolId);
            if (selectedSchoolId) {
              setSchoolError("");
            }
          }}
          options={
            schools?.map((school) => ({
              value: school.school_id,
              label: school.school_name,
            })) || []
          }
          error={schoolError}
          required
        />
        <Select
          label="Degree"
          placeholder="Select a degree"
          className="mb-4"
          value={degree_id || ""}
          onChange={(value) => {
            const selectedDegreeId = Number(value);
            setDegreeId(selectedDegreeId);
            if (selectedDegreeId) {
              setDegreeError("");
            }
          }}
          options={
            degrees?.map((degree) => ({
              value: degree.degree_id,
              label: degree.degree_name,
            })) || []
          }
          error={degreeError}
          required
        />
        <Select
          label="Class of"
          placeholder="Select graduation year"
          className="mb-4"
          value={classYear}
          onChange={(value) => {
            setClassYear(String(value));
            if (value) {
              setClassError("");
            }
          }}
          options={Array.from({ length: 101 }, (_, i) => 2000 + i).map(
            (yearValue) => ({
              value: yearValue.toString(),
              label: yearValue.toString(),
            })
          )}
          error={classError}
          required
        />
      </>
    );
  };

  const renderConfirmationStep = (): JSX.Element => {
    const selectedSchool = schools?.find(
      (school) => school.school_id === school_id
    );
    const selectedDegree = degrees?.find(
      (degree) => degree.degree_id === degree_id
    );

    return (
      <div className="bg-gray-50 py-6 rounded-lg mb-6">
        <h3 className="text-lg font-semibold mb-4 text-center">
          Please confirm your information:
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="font-medium text-gray-700">School:</span>
            <span className="text-gray-900">
              {selectedSchool?.school_name || "Not selected"}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="font-medium text-gray-700">Degree:</span>
            <span className="text-gray-900">
              {selectedDegree?.degree_name || "Not selected"}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-200">
            <span className="font-medium text-gray-700">Class of:</span>
            <span className="text-gray-900">{classYear || "Not selected"}</span>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <Button
            title="Back"
            onClick={() => setCurrentStep("basic")}
            variant="outline"
            className="flex-1"
          />
          <Button
            title="Confirm"
            onClick={() => {
              // Save to localStorage
              localStorage.setItem("selected_school_id", String(school_id));
              localStorage.setItem(
                "selected_school_name",
                selectedSchool?.school_name || ""
              );
              localStorage.setItem("selected_degree_id", String(degree_id));
              localStorage.setItem(
                "selected_degree_name",
                selectedDegree?.degree_name || ""
              );
              localStorage.setItem("selected_class_year", classYear);

              setCurrentStep("email");
            }}
            variant="fill"
            className="flex-1"
          />
        </div>
      </div>
    );
  };

  const renderEmailFields = (): JSX.Element => {
    const handleSendOtp = async () => {
      if (!email) {
        setError("Please enter your Email");
        return;
      } else {
        setError("");
      }

      if (!validateEmail(email)) {
        setError("Please enter valid email address");
        return;
      } else {
        setError("");
        try {
          const response = await apiService.sendOtp({
            email,
            school_id,
            degree_id,
            class_year: classYear,
          });

          if (response.data.key == 5) {
            Swal.fire({
              icon: "error",
              title: "Account Deactivated",
              text: "Your account has been deactivated by admin. Please contact support.",
              showConfirmButton: true,
              confirmButtonText: "OK",
            });
            return;
          }

          // Check if email is already registered with different school/degree/class
          if (response.data.key == 6) {
            Swal.fire({
              icon: "error",
              title: "Email Already Registered",
              text: "This email is already connected to a different account. Please make sure you entered the information correctly.",
              showConfirmButton: true,
              confirmButtonText: "OK",
            });
            return;
          }

          if (response.data.success) {
            setStatus(true);
            Swal.fire({
              icon: "success",
              title: "OTP Sent!",
              text: "An OTP has been sent to your registered email. Please check your inbox and enter the OTP.",
              showConfirmButton: false,
              timer: 3000,
            });
            setUserId(response.data.user_id);
          }
        } catch (error) {
          console.error("Error sending OTP:", error);
        }
      }
    };

    return (
      <>
        <div className="relative">
          <TextField
            label="Email"
            placeholder="Please enter your educational email"
            value={email}
            onChange={(value) => setEmail(value.trim())}
            className="mb-2"
            error={error}
          />
          {email && validateEmail(email) && (
            <button
              className="h-8 absolute right-2 bottom-2 px-3 py-1 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors duration-200 shadow-lg text-sm font-medium"
              onClick={handleSendOtp}
              title="Send OTP to verify email"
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
        <p className="text-xs text-gray-500 mb-4">
          Your email will always stay anonymous, we only use it to confirm you
          are a student
        </p>
        <TextField
          label="Enter OTP"
          placeholder="Please enter the OTP code that was sent to your email"
          value={otp}
          onChange={(value) => setOtp(value)}
          error={otpError}
          maxLength={4}
          type="text"
          className="mb-4"
        />
      </>
    );
  };

  const renderInputFields = (): JSX.Element => {
    switch (currentStep) {
      case "basic":
        return renderBasicInfoFields();
      case "confirmation":
        return renderConfirmationStep();
      case "email":
        return renderEmailFields();
      default:
        return renderBasicInfoFields();
    }
  };

  const handleBasicInfoValidation = (): boolean => {
    let hasError = false;

    if (!school_id) {
      setSchoolError("Please select a school");
      hasError = true;
    } else {
      setSchoolError("");
    }

    if (!degree_id) {
      setDegreeError("Please select a degree");
      hasError = true;
    } else {
      setDegreeError("");
    }

    if (!classYear) {
      setClassError("Please select a class year");
      hasError = true;
    } else if (!validateClassYear(classYear)) {
      setClassError("Please enter a valid class year");
      hasError = true;
    } else {
      setClassError("");
    }

    return !hasError;
  };

  const handleVerifyOtp = async () => {
    let hasError = false;
    if (!email) {
      setError("Please enter your Email");
      hasError = true;
    } else if (!validateEmail(email)) {
      setError("Please enter valid educational email");
      hasError = true;
    } else {
      setError("");
    }

    if (!validateOtp(otp)) {
      setOtpError("Please enter 4 numbers");
      hasError = true;
    } else {
      setOtpError("");
    }

    if (hasError) {
      return;
    }

    try {
      const response = await apiService.login({
        school_id,
        degree_id,
        class_year: classYear,
        email,
        otp,
        token,
      });

      if (response.data.key == "otp") {
        Swal.fire({
          icon: "error",
          title: "Wrong OTP!",
          text: "The OTP you entered is incorrect. Please try again.",
          showConfirmButton: false,
          timer: 3000,
        });
        return;
      }

      if (response.data.success) {
        const token = response.data.token;
        setToken(token);
        const expiryTime = new Date().getTime() + 60 * 60 * 1000;

        // Clear OTP after successful login
        setOtp("");
        setOtpError("");

        localStorage.setItem("userid", userid ? String(userid) : "");
        localStorage.setItem("token", token ? String(token) : "");
        localStorage.setItem("tokenExpiry", expiryTime.toString());
        localStorage.setItem(
          "selected_school_id",
          school_id ? String(school_id) : ""
        );
        localStorage.setItem(
          "selected_degree_id",
          degree_id ? String(degree_id) : ""
        );
        localStorage.setItem("selected_class_year", classYear);
        localStorage.setItem("year", classYear);

        // Store names for display purposes
        const selectedSchool = schools?.find(
          (school) => school.school_id === school_id
        );
        const selectedDegree = degrees?.find(
          (degree) => degree.degree_id === degree_id
        );
        if (selectedSchool) {
          localStorage.setItem(
            "selected_school_name",
            selectedSchool.school_name
          );
        }
        if (selectedDegree) {
          localStorage.setItem(
            "selected_degree_name",
            selectedDegree.degree_name
          );
        }

        // Check if user has already agreed to terms (user-specific)
        const hasAgreedToTerms = localStorage.getItem(`termsAgreed_${userid}`);

        if (hasAgreedToTerms) {
          // User has already agreed to terms, go directly to home
          Swal.fire({
            icon: "success",
            title: "Email Verified Successfully!",
            text: "Your email has been verified.",
            showConfirmButton: false,
            timer: 1000,
            willClose: () => {
              navigate("/faq");
            },
          });
        } else {
          // First time login - show terms and conditions
          Swal.fire({
            icon: "success",
            title: "Email Verified Successfully!",
            text: "Your email has been verified.",
            showConfirmButton: false,
            timer: 1000,
            willClose: () => {
              setShowTerms(true);
            },
          });
        }
      } else {
        Swal.fire({
          icon: "error",
          title: "Login Failed",
          text:
            response.data.msg ||
            "An error occurred during login. Please try again.",
          showConfirmButton: true,
          confirmButtonText: "OK",
        });
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      Swal.fire({
        icon: "error",
        title: "Connection Error",
        text: "Unable to connect to the server. Please check your internet connection and try again.",
        showConfirmButton: true,
        confirmButtonText: "OK",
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

  const renderButton = (): JSX.Element => {
    if (currentStep === "basic") {
      return (
        <Button
          title="Continue"
          onClick={() => {
            if (handleBasicInfoValidation()) {
              setCurrentStep("confirmation");
            }
          }}
          disabled={!school_id || !degree_id || !classYear}
          fullWidth
          variant="fill"
        />
      );
    } else if (currentStep === "confirmation") {
      // Confirmation step buttons are handled in renderConfirmationStep
      return <></>;
    } else if (currentStep === "email") {
      return (
        <Button
          title="Start Rating"
          onClick={handleVerifyOtp}
          disabled={!email || !otp}
          fullWidth
          variant="fill"
        />
      );
    }

    return <></>;
  };

  const renderContent = (): JSX.Element => {
    return (
      <main style={{ paddingBottom: 0 }} className="container">
        <div className="w-full flex justify-start mb-4">
          <a 
            href="https://PopyLi.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-primary font-semibold hover:underline text-sm"
          >
            PopyLi.com
          </a>
        </div>
        {renderLogo()}
        {renderTitle()}
        {renderInputFields()}
        {renderButton()}
      </main>
    );
  };

  // Show Terms and Conditions if needed
  if (showTerms) {
    return <components.TermsAndConditions onAgree={handleTermsAgree} />;
  }

  return <>{renderContent()}</>;
};
