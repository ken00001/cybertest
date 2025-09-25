import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { apiService } from "../config/api";
import { hooks } from "../hooks";
import { components } from "../components";
import TextField from "../components/TextField";
import AutoCompleteTextField from "../components/AutoCompleteTextField";
import Select from "../components/Select";
import { svg } from "../assets/svg";
import "./RankNow.css";

interface School {
  school_name: string;
  school_id: number;
}

interface Dedree {
  degree_name: string;
  degree_id: number;
}

export const RankNow: React.FC = () => {
  const navigate = hooks.useNavigate();
  const [firstname, setFirstname] = useState<string>("");
  const [lastname, setLastname] = useState<string>("");
  const [samename, setSamename] = useState<string>("");
  const [school_id, setSchoolId] = useState<number | null>(null);
  const [selectedDegreeId, setSelectedDegreeId] = useState<number | null>(null);
  const [year, setYear] = useState("2026");
  const [sameschool, setSameschool] = useState<string>("");
  const [schools, setSchools] = useState<School[]>([]);
  const [degrees, setDegrees] = useState<Dedree[]>([]);
  const [previouslyRatedStudents, setPreviouslyRatedStudents] = useState<any[]>(
    []
  );
  const [filteredSuggestions, setFilteredSuggestions] = useState<any[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const [filteredLastnameSuggestions, setFilteredLastnameSuggestions] =
    useState<any[]>([]);
  const [isLoadingLastnameSuggestions, setIsLoadingLastnameSuggestions] =
    useState(false);
  const [duplicatePerson, setDuplicatePerson] = useState<any>(null);
  const [showDuplicateMessage, setShowDuplicateMessage] = useState(false);

  const [errors, setErrors] = useState({
    firstname: "",
    lastname: "",
    samename: "",
    school_id: "",
    degree_id: "",
    year: "",
    sameschool: "",
  });

  const { pathname } = useLocation();

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };

    scrollToTop();
  }, [pathname]);

  // Fetch schools and degrees once when component mounts
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const response = await apiService.getSchools();
        console.log("API Response:", response.data);
        setSchools(response.data.schools);

        // Auto-select school, degree, and class year from localStorage if available
        const storedSchoolId = localStorage.getItem("selected_school_id");
        const storedDegreeId = localStorage.getItem("selected_degree_id");
        const storedClassYear = localStorage.getItem("selected_class_year");

        if (storedSchoolId) {
          setSchoolId(Number(storedSchoolId));
        }
        if (storedDegreeId) {
          setSelectedDegreeId(Number(storedDegreeId));
        }
        if (storedClassYear) {
          setYear(storedClassYear);
        }

        setErrors((prevErrors) => ({
          ...prevErrors,
          school_id: "",
        }));
      } catch (error) {
        console.error("Error fetching schools:", error);
        setErrors((prevErrors) => ({
          ...prevErrors,
          school_id: "Failed to fetch schools. Please try again later.",
        }));
      }
    };

    const fetchDegrees = async () => {
      try {
        const response = await apiService.getDegrees();
        setDegrees(response.data.degree);
        setErrors((prevErrors) => ({
          ...prevErrors,
          degree_id: "",
        }));
      } catch (error) {
        console.error("Error fetching degrees:", error);
        setDegrees([]);
        setErrors((prevErrors) => ({
          ...prevErrors,
          degree_id: "Failed to fetch degrees. Please try again later.",
        }));
      }
    };

    fetchSchools();
    fetchDegrees();
  }, []);

  // Fetch previously rated students when school and year are selected
  useEffect(() => {
    if (school_id && year && selectedDegreeId) {
      fetchPreviouslyRatedStudents();
    }
  }, [school_id, year, selectedDegreeId]);

  const fetchPreviouslyRatedStudents = async () => {
    if (!selectedDegreeId) {
      setPreviouslyRatedStudents([]);
      return;
    }

    try {
      setIsLoadingSuggestions(true);
      const response = await apiService.getPreviouslyRatedStudents(
        school_id,
        year,
        selectedDegreeId
      );
      setPreviouslyRatedStudents(response.data.students || []);
    } catch (error) {
      console.error("Error fetching previously rated students:", error);
      setPreviouslyRatedStudents([]);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  const filterSuggestions = (inputValue: string) => {
    if (!inputValue.trim()) {
      setFilteredSuggestions([]);
      return;
    }

    const filtered = previouslyRatedStudents.filter((student) => {
      const fullName =
        `${student.first_name} ${student.last_name}`.toLowerCase();
      const input = inputValue.toLowerCase();

      // For single character, show students whose first or last name starts with that character
      if (input.length === 1) {
        return (
          student.first_name.toLowerCase().startsWith(input) ||
          student.last_name.toLowerCase().startsWith(input)
        );
      }

      // For multiple characters, use the original logic
      return (
        fullName.includes(input) ||
        student.first_name.toLowerCase().includes(input) ||
        student.last_name.toLowerCase().includes(input)
      );
    });

    setFilteredSuggestions(filtered);
  };

  const filterLastnameSuggestions = (inputValue: string) => {
    if (!inputValue.trim()) {
      setFilteredLastnameSuggestions([]);
      return;
    }

    const filtered = previouslyRatedStudents.filter((student) => {
      const input = inputValue.toLowerCase();

      // Filter by last name specifically
      return student.last_name.toLowerCase().includes(input);
    });

    setFilteredLastnameSuggestions(filtered);
  };

  const checkForDuplicateAndShowMessage = (
    firstName: string,
    lastName: string
  ) => {
    if (!firstName.trim() || !lastName.trim()) {
      setShowDuplicateMessage(false);
      setDuplicatePerson(null);
      return;
    }

    const fullName = `${firstName.trim()} ${lastName.trim()}`.toLowerCase();

    const existingPerson = previouslyRatedStudents.find((student) => {
      const studentFullName =
        `${student.first_name} ${student.last_name}`.toLowerCase();
      return studentFullName === fullName;
    });

    if (existingPerson) {
      setDuplicatePerson(existingPerson);
      setShowDuplicateMessage(true);
    } else {
      setShowDuplicateMessage(false);
      setDuplicatePerson(null);
    }
  };

  const useExistingPerson = () => {
    if (duplicatePerson) {
      // Populate all fields with the existing person's data
      setFirstname(duplicatePerson.first_name);
      setLastname(duplicatePerson.last_name);

      if (duplicatePerson.same_school) {
        setSameschool(duplicatePerson.same_school);
      }
      if (duplicatePerson.same_name) {
        setSamename(duplicatePerson.same_name);
      }
      if (duplicatePerson.class_year) {
        setYear(duplicatePerson.class_year);
      }
      if (duplicatePerson.degree_id) {
        setSelectedDegreeId(duplicatePerson.degree_id);
      }

      // Clear any existing errors for populated fields
      setErrors((prevErrors) => ({
        ...prevErrors,
        firstname: "",
        lastname: "",
        sameschool: duplicatePerson.same_school ? "" : prevErrors.sameschool,
        samename: duplicatePerson.same_name ? "" : prevErrors.samename,
        year: duplicatePerson.class_year ? "" : prevErrors.year,
        degree_id: duplicatePerson.degree_id ? "" : prevErrors.degree_id,
      }));

      setShowDuplicateMessage(false);
      setDuplicatePerson(null);
    }
  };

  const verifyToken = localStorage.getItem("token");
  if (!verifyToken) {
    navigate("/");
  }

  const renderLogo = (): JSX.Element => {
    return (
      <div className="relative flex justify-center items-center mb-3">
        <button
          onClick={() => navigate("/student-home")}
          className="absolute left-0 top-0 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
        >
          <svg.GoBackSvg />
        </button>
        <img
          src={require("../assets/other/EyeRL.png")}
          alt="Logo"
          className="w-24 h-24 rounded-xl cursor-pointer"
        />
      </div>
    );
  };

  const renderTitle = (): JSX.Element => {
    return (
      <h1 className="font-league-spartan text-2xl font-bold text-center mb-4">
        Who are you Ranking?
      </h1>
    );
  };

  const renderInputFields = (): JSX.Element => {
    return (
      <div className="flex flex-col gap-3">
        <AutoCompleteTextField
          label="First Name"
          placeholder="Start typing to see suggestions..."
          value={firstname}
          onChange={(value) => {
            setFirstname(value);
            filterSuggestions(value);
            checkForDuplicateAndShowMessage(value, lastname);
            if (value.trim() !== "") {
              setErrors((prevErrors) => ({
                ...prevErrors,
                firstname: "",
              }));
            }
          }}
          onSelect={(student) => {
            // When a student is selected, populate all available fields
            setFirstname(student.first_name);
            setLastname(student.last_name);

            // Populate additional fields if available
            if (student.same_school) {
              setSameschool(student.same_school);
            }
            if (student.same_name) {
              setSamename(student.same_name);
            }
            if (student.class_year) {
              setYear(student.class_year);
            }
            if (student.degree_id) {
              setSelectedDegreeId(student.degree_id);
            }

            // Clear any existing errors for populated fields
            setErrors((prevErrors) => ({
              ...prevErrors,
              firstname: "",
              lastname: "",
              sameschool: student.same_school ? "" : prevErrors.sameschool,
              samename: student.same_name ? "" : prevErrors.samename,
              year: student.class_year ? "" : prevErrors.year,
              degree_id: student.degree_id ? "" : prevErrors.degree_id,
            }));

            setFilteredSuggestions([]);
          }}
          suggestions={filteredSuggestions}
          isLoading={isLoadingSuggestions}
          error={errors.firstname}
        />
        <AutoCompleteTextField
          label="Last Name"
          placeholder="Start typing to see suggestions..."
          value={lastname}
          onChange={(value) => {
            setLastname(value);
            filterLastnameSuggestions(value);
            checkForDuplicateAndShowMessage(firstname, value);
            if (value.trim() !== "") {
              setErrors((prevErrors) => ({
                ...prevErrors,
                lastname: "",
              }));
            }
            if (value.trim() === firstname.trim()) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                lastname: "First name and Last name cannot be the same",
              }));
            }
          }}
          onSelect={(student) => {
            // When a student is selected, populate all available fields
            setFirstname(student.first_name);
            setLastname(student.last_name);

            // Populate additional fields if available
            if (student.same_school) {
              setSameschool(student.same_school);
            }
            if (student.same_name) {
              setSamename(student.same_name);
            }
            if (student.class_year) {
              setYear(student.class_year);
            }
            if (student.degree_id) {
              setSelectedDegreeId(student.degree_id);
            }

            // Clear any existing errors for populated fields
            setErrors((prevErrors) => ({
              ...prevErrors,
              firstname: "",
              lastname: "",
              sameschool: student.same_school ? "" : prevErrors.sameschool,
              samename: student.same_name ? "" : prevErrors.samename,
              year: student.class_year ? "" : prevErrors.year,
              degree_id: student.degree_id ? "" : prevErrors.degree_id,
            }));

            setFilteredLastnameSuggestions([]);
          }}
          suggestions={filteredLastnameSuggestions}
          isLoading={isLoadingLastnameSuggestions}
          error={errors.lastname}
        />

        {/* Duplicate Person Message - shown below Last Name field */}
        {showDuplicateMessage && duplicatePerson && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3 flex-1">
                <h3 className="text-sm font-medium text-yellow-800">
                  This person already exists in the system
                </h3>
                 <div className="mt-2 text-sm text-yellow-700">
                   <p>
                     We found{" "}
                     <strong>
                       {duplicatePerson.first_name} {duplicatePerson.last_name}
                     </strong>{" "}
                     in our records. You must pick the existing user to avoid duplicates.
                   </p>
                 </div>
                 <div className="mt-3">
                   <button
                     type="button"
                     onClick={useExistingPerson}
                     className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-md text-sm font-medium hover:bg-yellow-200 transition-colors"
                   >
                     Use This Person
                   </button>
                 </div>
              </div>
            </div>
          </div>
        )}

        <Select
          label="Is there another person with the exact same name in this class?"
          placeholder="Select"
          value={samename}
          onChange={(value) => {
            const sameNameValue = String(value);
            setSamename(sameNameValue);
            if (sameNameValue) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                samename: "",
              }));
            }
          }}
          options={[
            { value: "no", label: "No" },
            { value: "yes", label: "Yes" },
          ]}
          error={errors.samename}
        />

        <Select
          label="School"
          placeholder="Select a school"
          value={school_id || ""}
          onChange={(value) => {
            const schoolId = Number(value);
            setSchoolId(schoolId);
            if (schoolId) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                school_id: "",
              }));

              // Save school selection to localStorage
              localStorage.setItem("selected_school_id", String(schoolId));

              // Save school name for display purposes
              const selectedSchool = schools.find(
                (school) => school.school_id === schoolId
              );
              if (selectedSchool) {
                localStorage.setItem(
                  "selected_school_name",
                  selectedSchool.school_name
                );
              }
            }
          }}
          options={schools.map((data) => ({
            value: data.school_id,
            label: data.school_name,
          }))}
          error={errors.school_id}
          disabled={!!localStorage.getItem("selected_school_id")}
        />

        <Select
          label="Degree"
          placeholder="Select a degree"
          value={selectedDegreeId || ""}
          onChange={(value) => {
            const degreeId = Number(value);
            setSelectedDegreeId(degreeId);
            if (degreeId) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                degree_id: "",
              }));
            }
          }}
          options={degrees.map((data) => ({
            value: data.degree_id,
            label: data.degree_name,
          }))}
          error={errors.degree_id}
          disabled={!!localStorage.getItem("selected_degree_id")}
        />

        <Select
          label="Class Year"
          placeholder="Select year"
          value={year}
          onChange={(value) => {
            const yearValue = String(value);
            setYear(yearValue);
            if (yearValue) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                year: "",
              }));
            }
          }}
          options={Array.from({ length: 101 }, (_, i) => 2000 + i).map(
            (yearValue) => ({
              value: yearValue.toString(),
              label: yearValue.toString(),
            })
          )}
          error={errors.year}
          disabled={!!localStorage.getItem("selected_class_year")}
        />

        <Select
          label="Are you in school with this person?"
          placeholder="Choose"
          value={sameschool}
          onChange={(value) => {
            const sameSchoolValue = String(value);
            setSameschool(sameSchoolValue);
            if (sameSchoolValue) {
              setErrors((prevErrors) => ({
                ...prevErrors,
                sameschool: "",
              }));
            }
          }}
          options={[
            { value: "no", label: "No" },
            { value: "yes", label: "Yes" },
          ]}
          error={errors.sameschool}
        />

        <p className="text-xs text-gray-500 mb-5">
          <span className="font-medium text-danger">Note : </span>
          you should only rank people who are in your school and you know
          personally
        </p>
      </div>
    );
  };
  const handleSubmit = () => {
    const newErrors: {
      firstname: string;
      lastname: string;
      samename: string;
      school_id: string;
      degree_id: string;
      year: string;
      sameschool: string;
    } = {
      firstname: "",
      lastname: "",
      samename: "",
      school_id: "",
      degree_id: "",
      year: "",
      sameschool: "",
    };

    if (!firstname) newErrors.firstname = "Please enter first name";
    if (!lastname) newErrors.lastname = "Please enter last name";
    if (!samename)
      newErrors.samename =
        "Please indicate if there's another person with the same name";
    if (!school_id) newErrors.school_id = "Please select school";
    if (!selectedDegreeId) newErrors.degree_id = "Please select degree";
    if (!year) newErrors.year = "Please select class year";
    if (!sameschool)
      newErrors.sameschool =
        "Please indicate if you're in the same school as this person";
    if (sameschool && sameschool !== "yes")
      newErrors.sameschool =
        "You must be in the same school as this person to rate them";

    if (Object.values(newErrors).some((error) => error !== "")) {
      setErrors(newErrors);
      return;
    }

    localStorage.setItem("f_name", firstname);
    localStorage.setItem("l_name", lastname);
    localStorage.setItem("s_name", samename);
    localStorage.setItem("school_id", JSON.stringify(school_id));
    localStorage.setItem("degree_id", JSON.stringify(selectedDegreeId));
    localStorage.setItem("year", year);
    localStorage.setItem("s_school", sameschool);

    navigate("/ranknow-two");
  };

  const renderButton = (): JSX.Element => {
    // Check if all required fields are filled and sameschool is "yes"
    const isFormValid =
      firstname &&
      lastname &&
      samename &&
      school_id &&
      selectedDegreeId &&
      year &&
      sameschool === "yes";

    return (
      <components.Button
        title="Start Rating"
        onClick={handleSubmit}
        fullWidth
        disabled={!isFormValid}
        style={{
          opacity: isFormValid ? 1 : 0.5,
          cursor: isFormValid ? "pointer" : "not-allowed",
        }}
      />
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <main className="px-5">
        {renderLogo()}
        {renderTitle()}
        {renderInputFields()}
        {renderButton()}
      </main>
    );
  };

  return <>{renderContent()}</>;
};
