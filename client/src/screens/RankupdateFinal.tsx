import React, { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { apiService } from "../config/api";
import { hooks } from "../hooks";
import Button from "../components/Button";
import Card from "../components/Card";
import RatingSlider from "../components/RatingSlider";
import { APP_PREFIX_PATH } from "../config";

export const RankupdateFinal: React.FC = () => {
  const { ranking_user_id } = useParams();
  console.log(ranking_user_id);

  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const verifyToken = localStorage.getItem("token");
  if (!verifyToken) {
    navigate(APP_PREFIX_PATH + "/");
  }

  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };
    GetSingleUserData();
    scrollToTop();
  }, [pathname]);

  const [ratingOne, setRatingOne] = useState(() => {
    const saved = localStorage.getItem("ratingOne");
    return saved ? parseInt(saved) : 3;
  });
  const [ratingTwo, setRatingTwo] = useState(() => {
    const saved = localStorage.getItem("ratingTwo");
    return saved ? parseInt(saved) : 3;
  });
  const [ratingThree, setRatingThree] = useState(() => {
    const saved = localStorage.getItem("ratingThree");
    return saved ? parseInt(saved) : 3;
  });
  const [ratingFour, setRatingFour] = useState(() => {
    const saved = localStorage.getItem("ratingFour");
    return saved ? parseInt(saved) : 3;
  });
  const [ratingFive, setRatingFive] = useState(() => {
    const saved = localStorage.getItem("ratingFive");
    return saved ? parseInt(saved) : 3;
  });
  const [ratingSix, setRatingSix] = useState(() => {
    const saved = localStorage.getItem("ratingSix");
    return saved ? parseInt(saved) : 3;
  });
  const [ratingSeven, setRatingSeven] = useState(() => {
    const saved = localStorage.getItem("ratingSeven");
    return saved ? parseInt(saved) : 3;
  });
  const [feedback, setFeedback] = useState("");

  const first_name = localStorage.getItem("f_name");
  const last_name = localStorage.getItem("l_name");
  const ranking_yourself = localStorage.getItem("r_self");
  const s_name = localStorage.getItem("s_name");
  const new_school_id = JSON.parse(localStorage.getItem("school_id") || "[]");
  const new_degree_id = JSON.parse(localStorage.getItem("degree_id") || "[]");
  const class_year = localStorage.getItem("year");
  const sameschool = localStorage.getItem("s_school");
  const user_id = localStorage.getItem("userid");
  const school_id = localStorage.getItem("schoolid");

  const GetSingleUserData = async () => {
    try {
      const user_id = localStorage.getItem("userid");
      console.log("User ID", user_id);

      const response = await apiService.getUserDetails(ranking_user_id);
      console.log("API Response:", response.data);
      console.log("API Response Now:", response.data.data);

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
          navigate(APP_PREFIX_PATH + "/ranked-people");
          return;
        }
      }

      setRatingOne(response.data.data.critical_thinking_skill);
      setRatingTwo(response.data.data.professional_skill);
      setRatingThree(response.data.data.team_skill);
      setRatingFour(response.data.data.motivation_skill);
      setRatingFive(response.data.data.leadership_skill);
      setRatingSix(response.data.data.company_person);
      setRatingSeven(response.data.data.want_this_student);
      setFeedback(response.data.data.feedback || "");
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
        navigate(APP_PREFIX_PATH + "/ranked-people");
      } else {
        alert(errorMsg);
        navigate(APP_PREFIX_PATH + "/ranked-people");
      }
    }
  };

  const handledata = async () => {
    const formData = {
      user_id,
      school_id,
      first_name,
      last_name,
      ranking_yourself,
      samename: s_name,
      new_school_id,
      new_degree_id,
      class_year,
      sameschool,
      ratingOne,
      ratingTwo,
      ratingThree,
      ratingFour,
      ratingFive,
      ratingSix,
      ratingSeven,
      feedback,
    };

    console.log("formData Data:", formData);

    try {
      const response = await apiService.updateRanking(
        ranking_user_id,
        formData
      );
      console.log("Data sent successfully:", response.data);
      navigate(APP_PREFIX_PATH + "/ranked-people");
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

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
            <h2 className="font-league-spartan text-lg font-bold text-primary mb-2">
              You can leave anonymous constructive feedback for {first_name}{" "}
              here:
            </h2>
          </div>
          <textarea
            value={feedback}
            onChange={(e) => {
              if (e.target.value.length <= 120) {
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
            maxLength={120}
          />
          <div className="text-sm text-gray-500 mt-2">
            {feedback.length}/120 characters
          </div>
        </Card>
      </>
    );
  };

  const renderButton = (): JSX.Element => {
    return <Button title="Update" fullWidth onClick={handledata} />;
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
