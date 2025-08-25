import React, { useState, useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
// import "./StudentRegister.css"
import "./RankNowTwo.css";
// import "./RankNow.css"
import axios from 'axios';

import { text } from '../text';
import { hooks } from '../hooks';
import { utils } from '../utils';
import { components } from '../components';
import { APP_PREFIX_PATH } from '../config';



export const RankUpdateTwo: React.FC = () => {

  const { ranking_user_id } = useParams();

  const navigate = hooks.useNavigate();

  const location = useLocation();
  const { pathname } = useLocation();

  const [rememberMe, setRememberMe] = React.useState(false);

  useEffect(() => {
      const scrollToTop = () => {
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
      };

      scrollToTop();
  }, [pathname]);

  const renderImageBackground = (): JSX.Element => {
      return <components.Background version={1} />;
  };



 


  const renderLogo = (): JSX.Element => {
      return (
          <img
              src={require('../assets/other/EyeRL.png')}
              alt='logo'
            //   onClick={() => navigate(APP_PREFIX_PATH + ("/student-register"))}
              style={{
                  margin: '0 auto',
                  marginBottom: 20,
                  marginTop: '10%',
                  width: utils.clcPercentage(375, 30),
                  cursor: 'pointer'
              }}
          />
      );
  };

  const renderTitle = (): JSX.Element => {
      return (
          <text.H1
              style={{
                  textTransform: 'capitalize',
                  textAlign: 'center',
                  marginBottom: 14,
                  color: '#180C37',
              }}
          >
            <h1> Update Data </h1>
              {/* {first_name} {last_name}  */}
          </text.H1>
      );
  };


  // localStorage.DeleteItem

  const [ratingOne, setRatingOne] = useState(3);  // Default value is 3 (neutral)
  const [ratingTwo, setRatingTwo] = useState(3);
  const [ratingThree, setRatingThree] = useState(3);
  const [ratingFour, setRatingFour] = useState(3);
  const [ratingFive, setRatingFive] = useState(3);
  const [ratingSix, setRatingSix] = useState(3);
  const [ratingSeven, setRatingSeven] = useState(3);

  const handleChangeOne = (event: React.ChangeEvent<HTMLInputElement>) => {
      setRatingOne(Number(event.target.value));
      // console.log(Number(event.target.value))
  };

  const handleChangeTwo = (event: React.ChangeEvent<HTMLInputElement>) => {
      setRatingTwo(Number(event.target.value));
  };

  const handleChangeThree = (event: React.ChangeEvent<HTMLInputElement>) => {
      setRatingThree(Number(event.target.value));
  };

  const handleChangeFour = (event: React.ChangeEvent<HTMLInputElement>) => {
      setRatingFour(Number(event.target.value));
  };

  const handleChangeFive = (event: React.ChangeEvent<HTMLInputElement>) => {
      setRatingFive(Number(event.target.value));
  };

  const handleChangeSix = (event: React.ChangeEvent<HTMLInputElement>) => {
      setRatingSix(Number(event.target.value));
  };

  const handleChangeSeven = (event: React.ChangeEvent<HTMLInputElement>) => {
      setRatingSeven(Number(event.target.value));
  };

  // let {ranking_user_id} = useParams();
  
  // console.log('ranking_user_id  :',ranking_user_id );


  const handledata = async () => {
     
    
      const formData = {
        ranking_user_id,
          ratingOne,
          ratingTwo,
          ratingThree,
          ratingFour,
          ratingFive,
          ratingSix,
          ratingSeven,

      };

      console.log('formData Data:',formData );

      try {

          const response = await axios.put('https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/update/:ranking_user_id',  formData);

          // console.log('Data sent successfully:', response.data);

        
      } catch (error) {

          console.error('Error sending data:', error);
      }
  };
  const renderInputFields = (): JSX.Element => {
      return (
          <>
          {/* <h1> Id : {  ranking_user_id  } </h1> */}
              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Analytical and critical thinking</h2>
                          <p>
                              How well did this student analyze complex
                              legal issues, think critically, and synthesize
                              information to offer clear and logical
                              solutions (in other words, are they smart?)
                          </p>
                      </div>
                  </div>
                  <div className='main_range_box'>
                      <input

                          type="range"
                          min="1"
                          max="6"
                          value={ratingOne}
                          onChange={handleChangeOne}
                      />
                      <div className='star_count'>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                          <span>6</span>
                      </div>
                  </div>
                  <p className='select-rating-text'>Selected Rating: {ratingOne}</p>
              </div>

              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Professionalism</h2>
                          <p>
                              How consistently did this student
                              demonstrate attention to detail in their
                              work, ensuring accuracy. how effectively
                              did they manage their responsibilities, meet
                              deadlines, and stay organized? (would you
                              trust them with an important task that has a
                              deadline?)
                          </p>
                      </div>
                  </div>
                  <div className='main_range_box'>
                      <input

                          type="range"
                          min="1"
                          max="6"
                          value={ratingTwo}
                          onChange={handleChangeTwo}
                      />
                      <div className='star_count'>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                          <span>6</span>
                      </div>
                  </div>
                  <p className='select-rating-text'>Selected Rating: {ratingTwo}</p>
              </div>

              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Team Skill</h2>
                          <p>
                              How effective is this student in
                              communicating ideas clearly, collaborating
                              with the others, and maintaining positive
                              interactions? (are they a team player or are
                              they toxic?)
                          </p>
                      </div>
                  </div>
                  <div className='main_range_box'>
                      <input

                          type="range"
                          min="1"
                          max="6"
                          value={ratingThree}
                          onChange={handleChangeThree}
                      />
                      <div className='star_count'>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                          <span>6</span>
                      </div>
                  </div>
                  <p className='select-rating-text'>Selected Rating: {ratingThree}</p>
              </div>

              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Motivation and Drive</h2>
                          <p>
                              How strongly did this student demonstrate
                              drive, ambition, and a motivation to
                              succeed (are they an Elle Woods or a
                              Phoebe Buffay)?
                          </p>
                      </div>
                  </div>
                  <div className='main_range_box'>
                      <input

                          type="range"
                          min="1"
                          max="6"
                          value={ratingFour}
                          onChange={handleChangeFour}
                      />
                      <div className='star_count'>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                          <span>6</span>
                      </div>
                  </div>
                  <p className='select-rating-text'>Selected Rating: {ratingFour}</p>
              </div>

              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Leadership skills</h2>
                          <p>
                              How effectively did this student
                              demonstrate leadership skills, such as
                              guiding others, inspiring collaboration, and
                              taking initiative when needed (would you be
                              happy if this person is the CEO of the
                              company you work for?)
                          </p>
                      </div>
                  </div>
                  <div className='main_range_box'>
                      <input

                          type="range"
                          min="1"
                          max="6"
                          value={ratingFive}
                          onChange={handleChangeFive}
                      />
                      <div className='star_count'>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                          <span>6</span>
                      </div>
                  </div>
                  <p className='select-rating-text'>Selected Rating: {ratingFive}</p>
              </div>

              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Company Person</h2>
                          <p>
                              does this student align themself with established organizational
                              norms and expectations (e.g., “company person” that values traditional
                              structures), versus them demonstrating a preference  challenging
                              conventional approaches and social structures?A higher ranking
                              notes a traditional structure person while a lower one is for
                              more rebellious individuals.
                          </p>
                      </div>
                  </div>
                  <div className='main_range_box'>
                      <input

                          type="range"
                          min="1"
                          max="6"
                          value={ratingSix}
                          onChange={handleChangeSix}
                      />
                      <div className='star_count'>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                          <span>6</span>
                      </div>
                  </div>
                  <p className='select-rating-text'>Selected Rating: {ratingSix}</p>
              </div>

              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Would you want them on your team?</h2>
                          <p>
                              How strongly would you want
                              this student on your team in the future?
                          </p>
                      </div>
                  </div>
                  <div className='main_range_box'>
                      <input

                          type="range"
                          min="1"
                          max="6"
                          value={ratingSeven}
                          onChange={handleChangeSeven}
                      />
                      <div className='star_count'>
                          <span>1</span>
                          <span>2</span>
                          <span>3</span>
                          <span>4</span>
                          <span>5</span>
                          <span>6</span>
                      </div>
                  </div>
                  <p className='select-rating-text'>Selected Rating: {ratingSeven}</p>
              </div>


              <div className='range_box'>
                  <div className='range_title_box'>
                      <div>
                          <h2>Is this person part of a minority group?</h2>
                          <p>
                              Are they a person of color, foreign student,
                              lgbtq+ or other, visit our website at Eye-
                              RL.com/FAQ to learn more about this question
                          </p>
                      </div>
                  </div>
                  <div className='lastOption_box col-xl-12'>
                      <select name="" id="" >
                          <option value="">No</option>
                          <option value="">Yes</option>
                          <option value="">I'm not sure</option>
                      </select>

                  </div>
              </div>


          </>
      );
  };


  const renderButton = (): JSX.Element => {
      return (
          <components.Button
              title='Update'
              onClick={() => {

                  handledata();
                //   navigate('#');
                navigate(APP_PREFIX_PATH + "/ranked-people"); 

              }}
              style={{ marginBottom: 20 }}
          />
      );
  };



  const renderContent = (): JSX.Element => {
      return (
          <main
              style={{ paddingBottom: 0 }}
              className='container'
          >
              {renderLogo()}
              {renderTitle()}
              {/* {renderDescription()} */}
              {renderInputFields()}
              {/* {renderRemForgot()} */}
              {renderButton()}
              {/* {renderIfDonTHaveAccount()} */}
              {/* {renderSocials()} */}
          </main>
      );
  };

  return (
      <>
          {renderImageBackground()}
          {/* {renderHeader()} */}
          {renderContent()}
      </>
  );
};

export default RankUpdateTwo;
