import React, { useEffect, useState } from 'react';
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

export const RankupdateFinal: React.FC = () => {

     const { ranking_user_id } = useParams();
     console.log(ranking_user_id)

    const navigate = hooks.useNavigate();
    
    const location = useLocation();
    const { pathname } = useLocation();

    const [rememberMe, setRememberMe] = React.useState(false);

    const verifyToken = localStorage.getItem('token');
    if (!verifyToken) {
        navigate(APP_PREFIX_PATH + "/");
    }

    useEffect(() => {
        const scrollToTop = () => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;

        };
        GetSingleUserData()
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
                // onClick={() => navigate(APP_PREFIX_PATH + ("/student-register"))}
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
                {first_name} {last_name}
            </text.H1>
        );
    };


    // localStorage.DeleteItem

    const [ratingOne, setRatingOne] = useState(3); // Default value is 3 (neutral)
    const [ratingTwo, setRatingTwo] = useState(3);
    const [ratingThree, setRatingThree] = useState(3);
    const [ratingFour, setRatingFour] = useState(3);
    const [ratingFive, setRatingFive] = useState(3);
    const [ratingSix, setRatingSix] = useState(3);
    const [ratingSeven, setRatingSeven] = useState(3);
    const [minoritygroup, setMinoritygroup] = useState<string>('');

    const GetSingleUserData = async () => {
        try {
            const user_id = localStorage.getItem('userid');
            console.log("User ID", user_id);
    
            // Make sure user_id is passed as an object in the body
            const response = await axios.get(`https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/details/${ranking_user_id}`);
            console.log('API Response:', response.data);
            console.log('API Response Now:', response.data.data);

            setRatingOne(response.data.data.critical_thinking_skill)
            setRatingTwo(response.data.data.professional_skill)
            setRatingThree(response.data.data.team_skill)
            setRatingFour(response.data.data.motivation_skill)
            setRatingFive(response.data.data.leadership_skill)
            setRatingSix(response.data.data.company_person)
            setRatingSeven(response.data.data.want_this_student)
            setMinoritygroup(response.data.data.check_minority_group)

        } catch (error) {
            console.error('Error fetching user data:', error);
        }
    };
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

    const handleChangeminoritygroup = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setMinoritygroup(e.target.value);
    };


    const first_name = localStorage.getItem('f_name');
    const last_name = localStorage.getItem('l_name');
    const ranking_yourself = localStorage.getItem('r_self');
    const gender = localStorage.getItem('gender');
    const s_name = localStorage.getItem('s_name');
    // const schoolname = localStorage.getItem('schoolname');
    const new_school_id = JSON.parse(localStorage.getItem('school_id') || '[]');
    const new_degree_id = JSON.parse(localStorage.getItem('degree_id') || '[]');
    const class_year = localStorage.getItem('year');
    const sameschool = localStorage.getItem('s_school');
    const user_id = localStorage.getItem('userid');
    const school_id = localStorage.getItem('schoolid');

   

    


    const handledata = async () => {
        //  let user_id = 654;
        //  let school_id = 3;
        //  let same_school = 0;

        const formData = {
            user_id,
            school_id,
            first_name,
            last_name,
            ranking_yourself,
            gender,
            // s_name,
            // schoolname,
            // new_school_id,
            // new_degree_id,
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

            // minorityGroup: document.getElementById('minorityGroupSelect')?.value || '', // Assuming the select has an id 'minorityGroupSelect'
        };

        console.log('formData Data:', formData);

        try {

            const response = await axios.put(`https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/update/${ranking_user_id}`, formData);

            console.log('Data sent successfully:', response.data);

            // localStorage.removeItem('f_name')

            // console.log('Form Data:', formData);

            // navigate('/next-page'); // Adjust to where you want to redirect after submitting
        } catch (error) {

            console.error('Error sending data:', error);
        }
    };

    // localStorage.removeItem('f_name');
    // localStorage.removeItem('l_name');
    // localStorage.removeItem('r_self');
    // localStorage.removeItem('gender');
    // localStorage.removeItem('s_name');
    // localStorage.removeItem('schoolname');
    // localStorage.removeItem('school_id');
    // localStorage.removeItem('degree_id');
    // localStorage.removeItem('year');
    // localStorage.removeItem('s_school');


    const renderInputFields = (): JSX.Element => {
        return (
            <>
                {/* <h1>  {  schoolname  } </h1> */}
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
                    <p className='select-rating-text'> Selected Rating: {ratingOne}</p>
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
                        <select
                            name="minoritygroup"
                            id="minoritygroup"
                            onChange={handleChangeminoritygroup}
                            value={minoritygroup} // Ensure controlled input
                        >
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                            <option value="not_sure">I'm not sure</option>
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

                    // navigate('#');

                    navigate(APP_PREFIX_PATH + '/ranked-people');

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


// Columbia
//  Cornell
//  Duke
//  Georgetown
//  Harvard
//  New York University
//  Northwestern University
//  Stanford
//  University of California, Berkeley
//   University of Chicago
//  University of Michigan
//  University of Pennsylvania
//   University of Virginia
//   Yale


// Note 2:
// Law School (JD)
// MBA
// Bachelor of accounting
