import React, { useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import axios from 'axios';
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

  const [ratingOne, setRatingOne] = useState(3);
  const [ratingTwo, setRatingTwo] = useState(3);
  const [ratingThree, setRatingThree] = useState(3);
  const [ratingFour, setRatingFour] = useState(3);
  const [ratingFive, setRatingFive] = useState(3);
  const [ratingSix, setRatingSix] = useState(3);
  const [ratingSeven, setRatingSeven] = useState(3);
  const [minoritygroup, setMinoritygroup] = useState<string>('');

  const first_name = localStorage.getItem('f_name');
  const last_name = localStorage.getItem('l_name');
  const ranking_yourself = localStorage.getItem('r_self');
  const gender = localStorage.getItem('gender');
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

      const response = await axios.get(`https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/details/${ranking_user_id}`);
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
    const formData = {
      user_id,
      school_id,
      first_name,
      last_name,
      ranking_yourself,
      gender,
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
      const response = await axios.put(`https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/update/${ranking_user_id}`, formData);
      console.log('Data sent successfully:', response.data);
      navigate(APP_PREFIX_PATH + '/ranked-people');
    } catch (error) {
      console.error('Error sending data:', error);
    }
  };

  const renderLogo = (): JSX.Element => {
    return (
      <div className='flex justify-center items-center mb-5'>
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
              How well did this student analyze complex legal issues, think critically, and synthesize information to offer clear and logical solutions (in other words, are they smart?)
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
              How consistently did this student demonstrate attention to detail in their work, ensuring accuracy. how effectively did they manage their responsibilities, meet deadlines, and stay organized? (would you trust them with an important task that has a deadline?)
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
              How effective is this student in communicating ideas clearly, collaborating with the others, and maintaining positive interactions? (are they a team player or are they toxic?)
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
              How strongly did this student demonstrate drive, ambition, and a motivation to succeed (are they an Elle Woods or a Phoebe Buffay)?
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
              How effectively did this student demonstrate leadership skills, such as guiding others, inspiring collaboration, and taking initiative when needed (would you be happy if this person is the CEO of the company you work for?)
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
              Would you want them on your team?
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              How strongly would you want this student on your team in the future?
            </p>
          </div>
          <RatingSlider
            value={ratingSeven}
            onChange={setRatingSeven}
            min={1}
            max={6}
          />
        </Card>

        <Card padding='lg' className='mb-6'>
          <div className='mb-4'>
            <h2 className='font-league-spartan text-xl font-bold text-primary mb-2'>
              Company Person
            </h2>
            <p className='text-gray-600 text-sm leading-relaxed'>
              does this student align themself with established organizational norms and expectations (e.g., "company person" that values traditional structures), versus them demonstrating a preference challenging conventional approaches and social structures?A higher ranking notes a traditional structure person while a lower one is for more rebellious individuals.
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
              Are they a person of color, foreign student, lgbtq+ or other, visit our website at Eye-RL.com/FAQ to learn more about this question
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
    return (
      <Button
        title='Update'
        fullWidth
        onClick={handledata}
      />
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <div className='p-5'>
        {renderLogo()}
        {renderTitle()}
        {renderInputFields()}
        {renderButton()}
      </div>
    );
  };

  return (
    <>
      {renderContent()}
    </>
  );
};