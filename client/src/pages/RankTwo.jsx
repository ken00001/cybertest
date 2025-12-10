import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import RatingSlider from "../components/ui/RatingSlider";
import Layout from "../components/layout/Layout";
import { insertRating, updateRatingById, getRatingById } from "../services/api.service";
import { useAuthContext } from "../context/AuthContext";

const RankTwo = () => {
    const navigate = useNavigate();
    const { user } = useAuthContext();

    const [formData, setFormData] = useState(() => ({
        rate1: 3,
        rate2: 3,
        rate3: 3,
        rate4: 3,
        rate5: 3,
        rate6: 3,
        feedback: "",
        first_name: localStorage.getItem("first_name"),
        last_name: localStorage.getItem("last_name"),
        is_another: localStorage.getItem("is_another"),
        is_personally: localStorage.getItem("is_personally"),
        school_id: localStorage.getItem("school_id"),
        degree_id: localStorage.getItem("degree_id"),
        class_year: localStorage.getItem("class_year"),
        user_id: null,
        email: "",
    }));

    const [student_id, setStudent_id] = useState(() => {
        const storedId = localStorage.getItem("student_id");
        return storedId && storedId !== "" ? storedId : null;
    });

    const updateFormData = (field, value) => {
        setFormData((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    useEffect(() => {
        // Scroll to top when component mounts
        // Use requestAnimationFrame to ensure it happens after render
        requestAnimationFrame(() => {
            window.scrollTo(0, 0);
        });
    }, []);

    useEffect(() => {
        if (user?.id) {
            setFormData((prev) => ({
                ...prev,
                user_id: user.id,
                email: user.email,
            }));
        }
    }, [user]);

    useEffect(() => {
        const fetchExistingRating = async () => {
            if (!student_id || !user?.id) {
                return;
            }

            try {
                const { data, error } = await getRatingById(student_id);
                
                if (error) {
                    console.error("Error fetching rating by id", error);
                    return;
                }

                if (data && data.user_id === user.id) {
                    // Pre-populate form with existing rating data
                    setFormData((prev) => ({
                        ...prev,
                        rate1: data.rate1 ?? prev.rate1,
                        rate2: data.rate2 ?? prev.rate2,
                        rate3: data.rate3 ?? prev.rate3,
                        rate4: data.rate4 ?? prev.rate4,
                        rate5: data.rate5 ?? prev.rate5,
                        rate6: data.rate6 ?? prev.rate6,
                        feedback: data.feedback ?? prev.feedback,
                    }));
                }
            } catch (error) {
                console.error("Unexpected error fetching rating by id", error);
            }
        };

        fetchExistingRating();
    }, [student_id, user]);

    const handledata = async () => {
        if (!user?.id) {
            navigate("/ranked-people");
            return;
        }

        try {
            // Map form data to database fields
            const ratingData = {
                user_id: formData.user_id,
                email: formData.email,
                first_name: formData.first_name,
                last_name: formData.last_name,
                is_another: formData.is_another,
                is_personally: formData.is_personally,
                school_id: formData.school_id,
                degree_id: formData.degree_id,
                class_year: formData.class_year,
                rate1: formData.rate1,
                rate2: formData.rate2,
                rate3: formData.rate3,
                rate4: formData.rate4,
                rate5: formData.rate5,
                rate6: formData.rate6,
                feedback: formData.feedback,
            };
            
            let result;
            
            if (student_id) {
                // Security check: Verify ownership before updating
                const { data: existingRating, error: fetchError } = await getRatingById(student_id);
                if (fetchError || !existingRating || existingRating.user_id !== user.id) {
                    console.error("Unauthorized update attempt");
                    navigate("/ranked-people");
                    return;
                }

                // Update existing rating
                result = await updateRatingById(student_id, ratingData);
                
                if (result.error) {
                    console.error("Error updating rating:", result.error);
                    return;
                }
            } else {
                // Insert new rating
                result = await insertRating(ratingData);
                
                if (result.error) {
                    console.error("Error inserting rating:", result.error);
                    return;
                }
            }
            
            // Clear student_id from localStorage
            localStorage.removeItem("student_id");
            
            navigate("/ranked-people");
        } catch (error) {
            console.error("Error in handledata:", error);
            navigate("/ranked-people");
        }
    };

    const renderLogo = () => {
        return (
            <div className="flex justify-center items-center mb-3">
                <img src="/EyeRL.png" alt="EyeRL Logo" className="w-24 h-24 rounded-xl cursor-pointer" />
            </div>
        );
    };

    const renderTitle = () => {
        return (
            <h1 className="font-league-spartan text-2xl font-bold text-center mb-4">
                {formData.first_name} {formData.last_name}
            </h1>
        );
    };

    const renderInputFields = () => {
        return (
            <>
                <Card padding="lg" className="mb-6">
                    <div className="mb-4">
                        <h2 className="font-league-spartan text-xl font-bold text-primary mb-2">
                            Analytical and critical thinking
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            How well did this student analyze complex issues, think
                            critically, and synthesize information to offer clear and logical
                            solutions (In other words, are they smart?)
                        </p>
                    </div>
                    <RatingSlider
                        value={formData.rate1}
                        onChange={(value) => updateFormData("rate1", value)}
                        min={1}
                        max={6}
                    />
                </Card>

                <Card padding="lg" className="mb-6">
                    <div className="mb-4">
                        <h2 className="font-league-spartan text-xl font-bold text-primary mb-2">
                            Professionalism
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            How consistently did this student demonstrate attention to detail
                            in their work, ensuring accuracy. How effectively did they manage
                            their responsibilities, meet deadlines, and stay organized? (Would
                            you trust them with an important task that has a deadline?)
                        </p>
                    </div>
                    <RatingSlider
                        value={formData.rate2}
                        onChange={(value) => updateFormData("rate2", value)}
                        min={1}
                        max={6}
                    />
                </Card>

                <Card padding="lg" className="mb-6">
                    <div className="mb-4">
                        <h2 className="font-league-spartan text-xl font-bold text-primary mb-2">
                            Team Skill
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            How effective is this student at communicating ideas clearly,
                            collaborating with others, and maintaining positive interactions?
                            (Would you want them on your team?)
                        </p>
                    </div>
                    <RatingSlider
                        value={formData.rate3}
                        onChange={(value) => updateFormData("rate3", value)}
                        min={1}
                        max={6}
                    />
                </Card>

                <Card padding="lg" className="mb-6">
                    <div className="mb-4">
                        <h2 className="font-league-spartan text-xl font-bold text-primary mb-2">
                            Motivation and Drive
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            How strongly did this student demonstrate drive, ambition, and a
                            motivation to succeed?
                        </p>
                    </div>
                    <RatingSlider
                        value={formData.rate4}
                        onChange={(value) => updateFormData("rate4", value)}
                        min={1}
                        max={6}
                    />
                </Card>

                <Card padding="lg" className="mb-6">
                    <div className="mb-4">
                        <h2 className="font-league-spartan text-xl font-bold text-primary mb-2">
                            Leadership skills
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            How effectively did this student demonstrate leadership skills,
                            such as guiding others, inspiring collaboration, and taking
                            initiative when needed?
                        </p>
                    </div>
                    <RatingSlider
                        value={formData.rate5}
                        onChange={(value) => updateFormData("rate5", value)}
                        min={1}
                        max={6}
                    />
                </Card>

                <Card padding="lg" className="mb-6">
                    <div className="mb-4">
                        <h2 className="font-league-spartan text-xl font-bold text-primary mb-2">
                            Work Environment
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Does this student foster a positive, respectful, and inclusive
                            working environment (Supportive, constructive, non-toxic)
                        </p>
                    </div>
                    <RatingSlider
                        value={formData.rate6}
                        onChange={(value) => updateFormData("rate6", value)}
                        min={1}
                        max={6}
                    />
                </Card>

                <Card padding="lg" className="mb-6">
                    <div className="mb-4">
                        <h2 className="font-league-spartan text-lg font-bold text-primary mb-2">
                            You can leave anonymous constructive feedback for {formData.first_name} here:
                        </h2>
                    </div>
                    <textarea
                        value={formData.feedback}
                        onChange={(e) => {
                            if (e.target.value.length <= 120) {
                                updateFormData("feedback", e.target.value);
                            }
                        }}
                        placeholder="Enter your feedback here..."
                        className="w-full px-4 py-3 rounded-lg
              bg-gradient-to-r from-[#DEDEDE] to-[#F2F2F200] bg-[#FAFAFA] border-0
              shadow-[inset_2px_2px_4px_rgba(0,0,0,0.25),inset_-2px_-2px_4px_rgba(255,255,255,0.9)]
              placeholder:text-gray
              focus:outline-none focus:ring-2 focus:ring-primary
              disabled:opacity-50 disabled:cursor-not-allowed
              read-only:bg-[#F2F2F2]
              transition-all duration-200 ease-in-out resize-none"
                        rows={5}
                        maxLength={120}
                    />
                    <div className="text-sm text-gray-500 mt-2">
                        {formData.feedback.length}/120 characters
                    </div>
                </Card>
            </>
        );
    };

    const renderButton = () => {
        return <Button title="Rate Next" fullWidth onClick={() => handledata()} />;
    };

    return <Layout>
        {renderLogo()}
        {renderTitle()}
        {renderInputFields()}
        {renderButton()}
    </Layout>;
};

export default RankTwo;