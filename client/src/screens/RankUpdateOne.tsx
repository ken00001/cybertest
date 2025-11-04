import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { apiService } from "../config/api";
import { hooks } from "../hooks";
import { components } from "../components";
import TextField from "../components/TextField";
import AutoCompleteTextField from "../components/AutoCompleteTextField";
import Select from "../components/Select";
import { svg } from "../assets/svg";

interface School {
  school_name: string;
  school_id: number;
}

interface Dedree {
  degree_name: string;
  degree_id: number;
}

export const RankUpdateOne: React.FC = () => {
  const { ranking_user_id } = useParams();
  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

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

  const [errors, setErrors] = useState({
    firstname: "",
    lastname: "",
    samename: "",
    school_id: "",
    degree_id: "",
    year: "",
    sameschool: "",
  });

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };
    GetSingleUserData();
    scrollToTop();
  }, [pathname]);

  // Fetch schools and degrees once when component mounts
  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const response = await apiService.getSchools();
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
      const input = inputValue.toLowerCase();

      // For first name field, only show students whose first name starts with the input
      return student.first_name.toLowerCase().startsWith(input);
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

      // Filter by last name specifically - should start with the input
      return student.last_name.toLowerCase().startsWith(input);
    });

    setFilteredLastnameSuggestions(filtered);
  };

  const verifyToken = localStorage.getItem("token");
  if (!verifyToken) {
    navigate("/");
  }

  const GetSingleUserData = async () => {
    try {
      const response = await apiService.getUserDetails(ranking_user_id);

      // Check if response indicates unauthorized access
      if (!response.data.success) {
        const errorMsg =
          response.data.msg || "You do not have access to this ranking.";
        if (
          errorMsg.includes("don't have access") ||
          errorMsg.includes("Unauthorized") ||
          response.data.key === "unauthorized"
        ) {
          alert(errorMsg);
          navigate("/ranked-people");
          return;
        }
      }

      setFirstname(response.data.data.first_name);
      setLastname(response.data.data.last_name);
      setSamename(response.data.data.same_name);
      setSchoolId(response.data.data.school_id);
      setSelectedDegreeId(response.data.data.degree_id);
      setSameschool(response.data.data.same_school);
      setYear(response.data.data.class_year);
    } catch (error: any) {
      console.error("Error fetching user data:", error);

      // Check for unauthorized access errors
      const errorMsg =
        error?.response?.data?.msg ||
        error?.message ||
        "An error occurred while loading the ranking.";

      if (
        error?.response?.status === 401 ||
        errorMsg.includes("don't have access") ||
        errorMsg.includes("Unauthorized") ||
        errorMsg.includes("token") ||
        error?.response?.data?.key === "unauthorized"
      ) {
        alert(errorMsg);
        navigate("/ranked-people");
      } else {
        alert(errorMsg);
        navigate("/ranked-people");
      }
    }
  };

  const renderLogo = (): JSX.Element => {
    return (
      <div className="relative flex justify-center items-center mb-3">
        <button
          onClick={() => navigate("/ranked-people")}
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
        Who are you Rating?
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
          fieldType="firstname"
          onChange={(value) => {
            setFirstname(value);
            filterSuggestions(value);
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
            // Default to "No" for "do you know them" question for previously rated students
            setSameschool("no");
            // Don't auto-populate same_name - let each user decide for themselves
            if (student.class_year) {
              setYear(student.class_year);
            }
            if (student.degree_id) {
              setSelectedDegreeId(student.degree_id);
            }

            // Save rating values to localStorage for the next page
            if (student.critical_thinking_skill) {
              localStorage.setItem(
                "ratingOne",
                student.critical_thinking_skill.toString()
              );
            }
            if (student.professional_skill) {
              localStorage.setItem(
                "ratingTwo",
                student.professional_skill.toString()
              );
            }
            if (student.team_skill) {
              localStorage.setItem(
                "ratingThree",
                student.team_skill.toString()
              );
            }
            if (student.motivation_skill) {
              localStorage.setItem(
                "ratingFour",
                student.motivation_skill.toString()
              );
            }
            if (student.leadership_skill) {
              localStorage.setItem(
                "ratingFive",
                student.leadership_skill.toString()
              );
            }
            if (student.company_person) {
              localStorage.setItem(
                "ratingSix",
                student.company_person.toString()
              );
            }
            if (student.want_this_student) {
              localStorage.setItem(
                "ratingSeven",
                student.want_this_student.toString()
              );
            }

            // Clear any existing errors for populated fields
            setErrors((prevErrors) => ({
              ...prevErrors,
              firstname: "",
              lastname: "",
              sameschool: "",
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
          fieldType="lastname"
          onChange={(value) => {
            setLastname(value);
            filterLastnameSuggestions(value);
            if (value.trim() !== "") {
              setErrors((prevErrors) => ({
                ...prevErrors,
                lastname: "",
              }));
            }
          }}
          onSelect={(student) => {
            // When a student is selected, populate all available fields
            setFirstname(student.first_name);
            setLastname(student.last_name);

            // Populate additional fields if available
            // Default to "No" for "do you know them" question for previously rated students
            setSameschool("no");
            // Don't auto-populate same_name - let each user decide for themselves
            if (student.class_year) {
              setYear(student.class_year);
            }
            if (student.degree_id) {
              setSelectedDegreeId(student.degree_id);
            }

            // Save rating values to localStorage for the next page
            if (student.critical_thinking_skill) {
              localStorage.setItem(
                "ratingOne",
                student.critical_thinking_skill.toString()
              );
            }
            if (student.professional_skill) {
              localStorage.setItem(
                "ratingTwo",
                student.professional_skill.toString()
              );
            }
            if (student.team_skill) {
              localStorage.setItem(
                "ratingThree",
                student.team_skill.toString()
              );
            }
            if (student.motivation_skill) {
              localStorage.setItem(
                "ratingFour",
                student.motivation_skill.toString()
              );
            }
            if (student.leadership_skill) {
              localStorage.setItem(
                "ratingFive",
                student.leadership_skill.toString()
              );
            }
            if (student.company_person) {
              localStorage.setItem(
                "ratingSix",
                student.company_person.toString()
              );
            }
            if (student.want_this_student) {
              localStorage.setItem(
                "ratingSeven",
                student.want_this_student.toString()
              );
            }

            // Clear any existing errors for populated fields
            setErrors((prevErrors) => ({
              ...prevErrors,
              firstname: "",
              lastname: "",
              sameschool: "",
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
            { value: "not_sure", label: "I'm not sure" },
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
          label="Do you personally know this student?"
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
          (you should only rate people who are in your school and you know
          personally)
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
    // samename is now optional - no validation required
    if (!school_id) newErrors.school_id = "Please select school";
    if (!selectedDegreeId) newErrors.degree_id = "Please select degree";
    if (!year) newErrors.year = "Please select class year";
    if (!sameschool)
      newErrors.sameschool =
        "Please indicate if you're in the same school as this person";

    if (Object.values(newErrors).some((error) => error !== "")) {
      setErrors(newErrors);
      return;
    }

    localStorage.setItem("f_name", firstname);
    localStorage.setItem("l_name", lastname);
    localStorage.setItem("s_name", samename || "N/A");
    localStorage.setItem("school_id", JSON.stringify(school_id));
    localStorage.setItem("degree_id", JSON.stringify(selectedDegreeId));
    localStorage.setItem("year", year);
    localStorage.setItem("s_school", sameschool);

    navigate(`/rankupdatefinal/${ranking_user_id}`);
  };

  const renderButton = (): JSX.Element => {
    return (
      <components.Button title="Next Page" onClick={handleSubmit} fullWidth />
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
