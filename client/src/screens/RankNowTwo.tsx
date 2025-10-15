import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { apiService } from "../config/api";
import { hooks } from "../hooks";
import Button from "../components/Button";
import Card from "../components/Card";
import RatingSlider from "../components/RatingSlider";
import "./RankNowTwo.css";

export const RankNowTwo: React.FC = () => {
  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const verifyToken = localStorage.getItem("token");
  if (!verifyToken) {
    navigate("/");
  }

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };

    scrollToTop();
  }, [pathname]);

  const renderLogo = (): JSX.Element => {
    return (
      <div className="flex justify-center items-center mb-3">
        <img
          src={require("../assets/other/EyeRL.png")}
          alt="logo"
          className="w-24 h-24 rounded-xl"
        />
      </div>
    );
  };

  const renderTitle = (): JSX.Element => {
    return (
      <h1 className="font-league-spartan text-2xl font-bold text-center mb-4">
        {first_name} {last_name}
      </h1>
    );
  };

  const [ratingOne, setRatingOne] = useState(3);
  const [ratingTwo, setRatingTwo] = useState(3);
  const [ratingThree, setRatingThree] = useState(3);
  const [ratingFour, setRatingFour] = useState(3);
  const [ratingFive, setRatingFive] = useState(3);
  const [ratingSix, setRatingSix] = useState(3);
  const [ratingSeven, setRatingSeven] = useState(3);
  const [feedback, setFeedback] = useState("");

  const first_name = localStorage.getItem("f_name");
  const last_name = localStorage.getItem("l_name");
  const school_id = JSON.parse(localStorage.getItem("school_id") || "[]");
  const degree_id = JSON.parse(localStorage.getItem("degree_id") || "[]");
  const class_year = localStorage.getItem("year");
  const sameschool = localStorage.getItem("s_school");
  const samename = localStorage.getItem("s_name");
  const user_id = localStorage.getItem("userid");

  const handledata = async () => {
    const formData = {
      user_id,
      school_id,
      degree_id,
      first_name,
      last_name,
      class_year,
      sameschool,
      samename,
      ratingOne,
      ratingTwo,
      ratingThree,
      ratingFour,
      ratingFive,
      ratingSix,
      ratingSeven,
      feedback,
    };

    try {
      const response = await apiService.submitRanking(formData);
      navigate("/ranked-people");
    } catch (error) {
      console.log(error);
    }
  };

  const renderInputFields = (): JSX.Element => {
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
            value={ratingOne}
            onChange={setRatingOne}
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
            value={ratingTwo}
            onChange={setRatingTwo}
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
            value={ratingThree}
            onChange={setRatingThree}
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
            value={ratingFour}
            onChange={setRatingFour}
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
            value={ratingFive}
            onChange={setRatingFive}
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
            value={ratingSix}
            onChange={setRatingSix}
            min={1}
            max={6}
          />
        </Card>

        <Card padding="lg" className="mb-6">
          <div className="mb-4">
            <h2 className="font-league-spartan text-xl font-bold text-primary mb-2">
              Leave one short piece of advice or feedback to {first_name} (max
              20 words)
            </h2>
          </div>
          <textarea
            value={feedback}
            onChange={(e) => {
              const words = e.target.value
                .trim()
                .split(/\s+/)
                .filter((word) => word.length > 0);
              if (words.length <= 20) {
                setFeedback(e.target.value);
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
            maxLength={200}
          />
          <div className="text-sm text-gray-500 mt-2">
            {
              feedback
                .trim()
                .split(/\s+/)
                .filter((word) => word.length > 0).length
            }
            /20 words
          </div>
        </Card>
      </>
    );
  };

  const renderButton = (): JSX.Element => {
    return <Button title="Rate Next" fullWidth onClick={() => handledata()} />;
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
