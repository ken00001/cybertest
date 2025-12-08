import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import AutoCompleteTextField from "../components/ui/AutoCompleteTextField";
import Select from "../components/ui/Select";
import Button from "../components/ui/Button";
import Layout from "../components/layout/Layout";
import { useAuthContext } from "../context/AuthContext";
import {
    getStudentById,
    getPreviousRatedStudents,
    getSchools,
    getDegrees,
    getRatingById,
} from "../services/api.service";

const RankOne = () => {
    const navigate = useNavigate();
    const { user } = useAuthContext();

    const [formData, setFormData] = useState({
        email: "",
        first_name: "",
        last_name: "",
        is_another: "",
        is_personally: "",
        school_id: null,
        degree_id: null,
        class_year: "2025",
    });

    const updateFormData = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const [schools, setSchools] = useState([]);
    const [degrees, setDegrees] = useState([]);

    const [previousRatedStudents, setPreviousRatedStudents] = useState([]);
    const [filteredSuggestions, setFilteredSuggestions] = useState([]);
    const [filteredLastnameSuggestions, setFilteredLastnameSuggestions] = useState([]);
    const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

    const [showDuplicateMessage, setShowDuplicateMessage] = useState(false);
    const [duplicatePerson, setDuplicatePerson] = useState(null);
    const [student_id, setStudent_id] = useState(null);

    const [errors, setErrors] = useState({
        first_name: "",
        last_name: "",
        is_another: "",
        is_personally: "",
    });

    const yearOptions = useMemo(
        () =>
            Array.from({ length: 101 }, (_, i) => {
                const yearValue = (2000 + i).toString();
                return { value: yearValue, label: yearValue };
            }),
        []
    );

    useEffect(() => {
        const fetchMetadata = async () => {
            try {
                const [{ data: schoolsData, error: schoolsError }, { data: degreesData, error: degreesError }] =
                    await Promise.all([getSchools(), getDegrees()]);

                if (schoolsError) {
                    throw schoolsError;
                }
                if (degreesError) {
                    throw degreesError;
                }

                setSchools(schoolsData ?? []);
                setDegrees(degreesData ?? []);
            } catch (error) {
                console.error("Failed to load schools/degrees:", error);
            }
        };

        fetchMetadata();
    }, []);

    useEffect(() => {
        const fetchStudentDetails = async () => {
            if (!user?.id) {
                return;
            }

            try {
                const { data, error } = await getStudentById(user.id);

                if (error) {
                    console.error("Error fetching authenticated student", error);
                    return;
                }

                if (data) {
                    setFormData((prev) => ({
                        ...prev,
                        school_id: data.school_id ?? prev.school_id,
                        degree_id: data.degree_id ?? prev.degree_id,
                        class_year: data.class_year ? String(data.class_year) : prev.class_year,
                    }));

                    const { data: data1, error: error1 } = await getPreviousRatedStudents(data.school_id, data.degree_id, data.class_year);

                    if (error1) {
                        console.error("Error fetching previous rated students", error1);
                        return;
                    }
                    setPreviousRatedStudents(data1 ?? []);
                }
            } catch (error) {
                console.error("Unexpected error fetching authenticated student", error);
            }
        };

        fetchStudentDetails();
    }, [user]);

    const filterSuggestions = (inputValue) => {
        if (!inputValue.trim()) {
            setFilteredSuggestions([]);
            return;
        }

        const filtered = previousRatedStudents.filter((student) => {
            const input = inputValue.toLowerCase();
            return student.first_name.toLowerCase().startsWith(input);
        });

        setFilteredSuggestions(filtered);
    };

    const filterLastnameSuggestions = (inputValue) => {
        if (!inputValue.trim()) {
            setFilteredLastnameSuggestions([]);
            return;
        }

        const filtered = previousRatedStudents.filter((student) => {
            const input = inputValue.toLowerCase();
            return student.last_name.toLowerCase().startsWith(input);
        });

        setFilteredLastnameSuggestions(filtered);
    };

    const checkForDuplicateAndShowMessage = (firstName, lastName) => {
        if (!firstName.trim() || !lastName.trim()) {
            setShowDuplicateMessage(false);
            setDuplicatePerson(null);
            return;
        }

        const fullName = `${firstName.trim()} ${lastName.trim()}`.toLowerCase();

        // Only check for duplicates rated by the current user
        const existingPerson = previousRatedStudents.find((student) => {
            const studentFullName = `${student.first_name} ${student.last_name}`.toLowerCase();
            const isSameName = studentFullName === fullName;
            const isRatedByCurrentUser = student.user_id === user?.id;
            return isSameName && isRatedByCurrentUser;
        });

        if (existingPerson) {
            setShowDuplicateMessage(true);
            setDuplicatePerson(existingPerson);
        } else {
            setShowDuplicateMessage(false);
            setDuplicatePerson(null);
        }
    };

    const useExistingPerson = () => {
        if (!duplicatePerson || !duplicatePerson.id) {
            return;
        }

        // Set student_id to the existing rating ID
        setStudent_id(duplicatePerson.id);
        
        // Set form data with existing person's info
        setFormData((prev) => ({
            ...prev,
            first_name: duplicatePerson.first_name,
            last_name: duplicatePerson.last_name,
            is_personally: duplicatePerson.is_personally ?? prev.is_personally,
            is_another: duplicatePerson.is_another ?? prev.is_another,
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            first_name: "",
            last_name: "",
            is_personally: duplicatePerson.is_personally ? "" : prevErrors.is_personally,
            is_another: duplicatePerson.is_another ? "" : prevErrors.is_another,
        }));

        setShowDuplicateMessage(false);
        setDuplicatePerson(null);
    };

    const handleSubmit = () => {
        const newErrors = {
            first_name: "",
            last_name: "",
            is_another: "",
            school_id: "",
            degree_id: "",
            class_year: "",
            is_personally: "",
        };

        if (!formData.first_name) newErrors.first_name = "Please enter first name";
        if (!formData.last_name) newErrors.last_name = "Please enter last name";
        // samename is now optional - no validation required
        if (!formData.school_id) newErrors.school_id = "Please select school";
        if (!formData.degree_id) newErrors.degree_id = "Please select degree";
        if (!formData.class_year) newErrors.class_year = "Please select class year";
        if (!formData.is_personally)
            newErrors.is_personally =
                "Please indicate if you personally know this student";
        if (formData.is_personally && formData.is_personally !== "yes")
            newErrors.is_personally =
                "You must personally know this student to rate them";

        if (Object.values(newErrors).some((error) => error !== "")) {
            setErrors(newErrors);
            return;
        }

        localStorage.setItem("first_name", formData.first_name);
        localStorage.setItem("last_name", formData.last_name);
        localStorage.setItem("is_another", formData.is_another);
        localStorage.setItem("is_personally", formData.is_personally);
        localStorage.setItem("school_id", formData.school_id);
        localStorage.setItem("degree_id", formData.degree_id);
        localStorage.setItem("class_year", formData.class_year);
        localStorage.setItem("student_id", student_id ? String(student_id) : "");

        navigate("/rank-two");
    };

    const renderLogo = () => {
        return (
            <div className="relative flex justify-center items-center mb-3">
                <button
                    onClick={() => navigate("/ranked-people")}
                    className="absolute left-0 top-0 p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-gray-700 hover:text-primary transition-colors duration-200"
                    >
                        <path d="M19 12H5"></path>
                        <path d="M12 19l-7-7 7-7"></path>
                    </svg>
                </button>
                <img src="/EyeRL.png" alt="EyeRL Logo" className="w-24 h-24 rounded-xl cursor-pointer" />
            </div>
        );
    };

    const renderTitle = () => {
        return (
            <h1 className="font-league-spartan text-2xl font-bold text-center mb-4">
                Who are you Rating?
            </h1>
        );
    };

    const renderInputFields = () => {
        return (
            <div className="flex flex-col gap-3">
                <AutoCompleteTextField
                    label="First Name"
                    placeholder="Start typing to see suggestions..."
                    value={formData.first_name}
                    fieldType="firstname"
                    onChange={(value) => {
                        filterSuggestions(value);
                        checkForDuplicateAndShowMessage(value, formData.last_name);
                        // Reset student_id when user types (not selecting from dropdown)
                        setStudent_id(null);
                        // Clear is_personally and is_another when user types manually
                        setFormData((prev) => ({
                            ...prev,
                            first_name: value,
                            is_personally: "",
                            is_another: "",
                        }));
                        if (value.trim() !== "") {
                            setErrors((prevErrors) => ({
                                ...prevErrors,
                                first_name: "",
                            }));
                        }
                    }}
                    onSelect={(student) => {
                        // Check if this student was already rated by current user
                        const isRatedByCurrentUser = student.user_id === user?.id;
                        
                        setFormData((prev) => ({
                            ...prev,
                            first_name: student.first_name,
                            last_name: student.last_name,
                            // Only auto-fill these fields if the student was already rated by current user
                            // Otherwise, set them to empty string so fields are blank
                            is_personally: isRatedByCurrentUser ? (student.is_personally || "") : "",
                            is_another: isRatedByCurrentUser ? (student.is_another || "") : "",
                        }));

                        setErrors((prevErrors) => ({
                            ...prevErrors,
                            first_name: "",
                            last_name: "",
                            // Clear errors for these fields when selecting a new person
                            is_personally: isRatedByCurrentUser ? prevErrors.is_personally : "",
                            is_another: isRatedByCurrentUser ? prevErrors.is_another : "",
                        }));

                        setFilteredSuggestions([]);
                        
                        // Check for duplicate immediately after selection
                        checkForDuplicateAndShowMessage(student.first_name, student.last_name);
                        
                        // Set student_id based on whether this student was already voted by current user
                        if (isRatedByCurrentUser && student.id) {
                            setStudent_id(student.id);
                        } else {
                            setStudent_id(null);
                        }
                    }}
                    suggestions={filteredSuggestions}
                    isLoading={isLoadingSuggestions}
                    error={errors.first_name}
                />
                <AutoCompleteTextField
                    label="Last Name"
                    placeholder="Start typing to see suggestions..."
                    value={formData.last_name}
                    fieldType="lastname"
                    onChange={(value) => {
                        filterLastnameSuggestions(value);
                        checkForDuplicateAndShowMessage(formData.first_name, value);
                        // Reset student_id when user types (not selecting from dropdown)
                        setStudent_id(null);
                        // Clear is_personally and is_another when user types manually
                        setFormData((prev) => ({
                            ...prev,
                            last_name: value,
                            is_personally: "",
                            is_another: "",
                        }));
                        if (value.trim() !== "") {
                            setErrors((prevErrors) => ({
                                ...prevErrors,
                                last_name: "",
                            }));
                        }
                        if (value.trim() === formData.first_name.trim() && value.trim() !== "") {
                            setErrors((prevErrors) => ({
                                ...prevErrors,
                                last_name: "First name and Last name cannot be the same",
                            }));
                        }
                    }}
                    onSelect={(student) => {
                        // Check if this student was already rated by current user
                        const isRatedByCurrentUser = student.user_id === user?.id;
                        
                        setFormData((prev) => ({
                            ...prev,
                            first_name: student.first_name,
                            last_name: student.last_name,
                            // Only auto-fill these fields if the student was already rated by current user
                            // Otherwise, set them to empty string so fields are blank
                            is_personally: isRatedByCurrentUser ? (student.is_personally || "") : "",
                            is_another: isRatedByCurrentUser ? (student.is_another || "") : "",
                        }));

                        setErrors((prevErrors) => ({
                            ...prevErrors,
                            first_name: "",
                            last_name: "",
                            // Clear errors for these fields when selecting a new person
                            is_personally: isRatedByCurrentUser ? prevErrors.is_personally : "",
                            is_another: isRatedByCurrentUser ? prevErrors.is_another : "",
                        }));

                        setFilteredLastnameSuggestions([]);
                        
                        // Check for duplicate immediately after selection
                        checkForDuplicateAndShowMessage(student.first_name, student.last_name);
                        
                        // Set student_id based on whether this student was already voted by current user
                        if (isRatedByCurrentUser && student.id) {
                            setStudent_id(student.id);
                        } else {
                            setStudent_id(null);
                        }
                    }}
                    suggestions={filteredLastnameSuggestions}
                    isLoading={isLoadingSuggestions}
                    error={errors.last_name}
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
                    value={formData.is_another}
                    onChange={(value) => {
                        const is_anotherValue = String(value);
                        updateFormData("is_another", is_anotherValue);
                        if (is_anotherValue) {
                            setErrors((prevErrors) => ({
                                ...prevErrors,
                                is_another: "",
                            }));
                        }
                    }}
                    options={[
                        { value: "no", label: "No" },
                        { value: "yes", label: "Yes" },
                        { value: "not_sure", label: "I'm not sure" },
                    ]}
                    error={errors.is_another}
                />

                <Select
                    label="School"
                    placeholder="Select a school"
                    value={formData.school_id ?? ""}
                    options={schools.map((school) => ({
                        value: school.id,
                        label: school.name,
                    }))}
                    error={errors.school_id}
                    disabled
                />

                <Select
                    label="Degree"
                    placeholder="Select a degree"
                    value={formData.degree_id ?? ""}
                    options={degrees.map((degree) => ({
                        value: degree.id,
                        label: degree.name,
                    }))}
                    error={errors.degree_id}
                    disabled
                />

                <Select
                    label="Class Year"
                    placeholder="Select year"
                    value={formData.class_year}
                    options={yearOptions}
                    error={errors.year}
                    disabled
                />

                <Select
                    label="Do you personally know this student?"
                    placeholder="Choose"
                    value={formData.is_personally}
                    onChange={(value) => {
                        const is_personallyValue = String(value);
                        updateFormData("is_personally", is_personallyValue);
                        if (is_personallyValue) {
                            setErrors((prevErrors) => ({
                                ...prevErrors,
                                is_personally: "",
                            }));
                        }
                    }}
                    options={[
                        { value: "no", label: "No" },
                        { value: "yes", label: "Yes" },
                    ]}
                    error={errors.is_personally}
                />

                <p className="text-xs text-gray-500 mb-5">
                    <span className="font-medium text-danger">Note : </span>
                    you should only rate people who are in your school and you know
                    personally
                </p>
            </div>
        );
    };

    const renderButton = () => {
        // Check if all required fields are filled and sameschool is "yes"
        const isFormValid =
            formData.first_name &&
            formData.last_name &&
            formData.school_id &&
            formData.degree_id &&
            formData.class_year &&
            !showDuplicateMessage && 
            !duplicatePerson && 
            formData.is_personally === "yes";

        return (
            <Button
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

    return <Layout>
        {renderLogo()}
        {renderTitle()}
        {renderInputFields()}
        {renderButton()}
    </Layout>;
};

export default RankOne;
