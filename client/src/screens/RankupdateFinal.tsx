import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { apiService } from '../config/api';
import { hooks } from '../hooks';
import { components } from '../components';
import Button from '../components/Button';
import Card from '../components/Card';
import Select from '../components/Select';
import RatingSlider from '../components/RatingSlider';
import { APP_PREFIX_PATH } from '../config';

export const RankupdateFinal: React.FC = () => {
  const { ranking_user_id } = useParams();
  console.log(ranking_user_id);

  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const verifyToken = localStorage.getItem('token');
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
    const saved = localStorage.getItem('ratingOne');
    return saved ? parseInt(saved) : 3;
  });
  const [ratingTwo, setRatingTwo] = useState(() => {
    const saved = localStorage.getItem('ratingTwo');
    return saved ? parseInt(saved) : 3;
  });
  const [ratingThree, setRatingThree] = useState(() => {
    const saved = localStorage.getItem('ratingThree');
    return saved ? parseInt(saved) : 3;
  });
  const [ratingFour, setRatingFour] = useState(() => {
    const saved = localStorage.getItem('ratingFour');
    return saved ? parseInt(saved) : 3;
  });
  const [ratingFive, setRatingFive] = useState(() => {
    const saved = localStorage.getItem('ratingFive');
    return saved ? parseInt(saved) : 3;
  });
  const [ratingSix, setRatingSix] = useState(() => {
    const saved = localStorage.getItem('ratingSix');
    return saved ? parseInt(saved) : 3;
  });
  const [ratingSeven, setRatingSeven] = useState(() => {
    const saved = localStorage.getItem('ratingSeven');
    return saved ? parseInt(saved) : 3;
  });
  const [minoritygroup, setMinoritygroup] = useState<string>(() => {
    const saved = localStorage.getItem('minoritygroup');
    return saved || '';
  });

  const first_name = localStorage.getItem('f_name');
  const last_name = localStorage.getItem('l_name');
  const ranking_yourself = localStorage.getItem('r_self');
  const s_name = localStorage.getItem('s_name');
  const new_school_id = JSON.parse(localStorage.getItem('school_id') || '[]');
  const new_degree_id = JSON.parse(localStorage.getItem('degree_id') || '[]');
  const class_year = localStorage.getItem('year');
  const sameschool = localStorage.getItem('s_school');
  const user_id = localStorage.getItem('userid');
  const school_id = localStorage.getItem('schoolid');

  const GetSingleUserData = async () => {
    try {
      const user_id = localStorage.getItem('userid');
      console.log("User ID", user_id);

      const response = await apiService.getUserDetails(ranking_user_id);
      console.log('API Response:', response.data);
      console.log('API Response Now:', response.data.data);

      setRatingOne(response.data.data.critical_thinking_skill);
      setRatingTwo(response.data.data.professional_skill);
      setRatingThree(response.data.data.team_skill);
      setRatingFour(response.data.data.motivation_skill);
      setRatingFive(response.data.data.leadership_skill);
      setRatingSix(response.data.data.company_person);
      setRatingSeven(response.data.data.want_this_student);
      setMinoritygroup(response.data.data.check_minority_group);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const handledata = async () => {
    // Validate that minority group question is answered
    if (!minoritygroup) {
      alert('Please answer the question about minority group status before submitting your rating.');
      return;
    }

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
      minoritygroup,
    };

    console.log('formData Data:', formData);

    try {
      const response = await apiService.updateRanking(ranking_user_id, formData);
      console.log('Data sent successfully:', response.data);
      navigate(APP_PREFIX_PATH + '/ranked-people');
    } catch (error) {
      console.error('Error sending data:', error);
    }
  };

  const renderLogo = (): JSX.Element => {
    return (
      <div className='flex justify-center items-center mb-3'>
        <img
          src={require('../assets/other/EyeRL.png')}
          alt='logo'
          className='w-24 h-24 rounded-xl'
        />
      </div>
    );
  };

  const renderTitle = (): JSX.Element => {
    return (
      <h1 className='font-league-spartan text-2xl font-bold text-center mb-4'>
        {first_name} {last_name}
      </h1>
    );
  };

  const renderInputFields = (): JSX.Element => {
    return (
      <>
        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Analytical and critical thinking
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              How well did this student analyze complex issues, think critically, and synthesize information to offer clear and logical solutions (In other words, are they smart?)
            </p>
          </div>
          <RatingSlider
            value={ratingOne}
            onChange={setRatingOne}
            min={1}
            max={6}
          />
        </Card>

        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Professionalism
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              How consistently did this student demonstrate attention to detail in their work, ensuring accuracy. How effectively did they manage their responsibilities, meet deadlines, and stay organized? (Would you trust them with an important task that has a deadline?)
            </p>
          </div>
          <RatingSlider
            value={ratingTwo}
            onChange={setRatingTwo}
            min={1}
            max={6}
          />
        </Card>

        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Team Skill
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              How effective is this student at communicating ideas clearly, collaborating with others, and maintaining positive interactions? (Would you want them on your team?)
            </p>
          </div>
          <RatingSlider
            value={ratingThree}
            onChange={setRatingThree}
            min={1}
            max={6}
          />
        </Card>

        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Motivation and Drive
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              How strongly did this student demonstrate drive, ambition, and a motivation to succeed?
            </p>
          </div>
          <RatingSlider
            value={ratingFour}
            onChange={setRatingFour}
            min={1}
            max={6}
          />
        </Card>

        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Leadership skills
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              How effectively did this student demonstrate leadership skills, such as guiding others, inspiring collaboration, and taking initiative when needed?
            </p>
          </div>
          <RatingSlider
            value={ratingFive}
            onChange={setRatingFive}
            min={1}
            max={6}
          />
        </Card>

        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Work Environment
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              Does this student foster a positive, respectful, and inclusive working environment (Supportive, constructive, non-toxic)
            </p>
          </div>
          <RatingSlider
            value={ratingSix}
            onChange={setRatingSix}
            min={1}
            max={6}
          />
        </Card>

        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Is this person part of a minority group?
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              Are they a person of color, foreign student, lgbtq+ or other minority? To understand more on why we ask this question please check our FAQ.
            </p>
          </div>
          <div className='mb-4'>
            <Select
              placeholder="Select an option"
              value={minoritygroup}
              onChange={(value) => setMinoritygroup(String(value))}
              options={[
                { value: "no", label: "No" },
                { value: "yes", label: "Yes" },
                { value: "not_sure", label: "I'm not sure" }
              ]}
            />
          </div>
        </Card>
      </>
    );
  };

  const renderButton = (): JSX.Element => {
    // Check if minority group question is answered
    const isFormValid = minoritygroup && minoritygroup.trim() !== '';
    
    return (
      <Button
        title='Update'
        fullWidth
        onClick={handledata}
        disabled={!isFormValid}
        style={{
          opacity: isFormValid ? 1 : 0.5,
          cursor: isFormValid ? 'pointer' : 'not-allowed'
        }}
      />
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <main className='px-5'>
        {renderLogo()}
        {renderTitle()}
        {renderInputFields()}
        {renderButton()}
      </main>
    );
  };

  return (
    <>
      {renderContent()}
    </>
  );
};