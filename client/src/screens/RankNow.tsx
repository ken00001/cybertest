import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import "./RankNow.css"
import axios from 'axios';
import { text } from '../text';
import { hooks } from '../hooks';
import { utils } from '../utils';
import { components } from '../components';
import { APP_PREFIX_PATH } from '../config';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faArrowLeft } from '@fortawesome/free-solid-svg-icons';

interface School {
    school_name: string;
    school_id: number;
    // id: number;
}

interface Dedree {
    degree_name: string;
    degree_id: number;
    // id: number;
}


export const RankNow: React.FC = () => {
    const navigate = hooks.useNavigate();


    const [firstname, setFirstname] = useState<string>('');
    const [lastname, setLastname] = useState<string>('')
    const [rankSelf, setRankSelf] = useState<string>('')
    const [gender, setGender] = useState<string>('');
    const [samename, setSamename] = useState<string>('');
    const [school_id, setSchoolId] = useState<number | null>(null);
    const [selectedDegreeId, setSelectedDegreeId] = useState<number | null>(null);
    const [year, setyear] = useState('2026')
    const [sameschool, setSameschool] = useState<string>('');
    const [firstInput, showFirstInput] = useState<string>('')
    const [lastInput, showLastInput] = useState<string>('')
    const [schools, setSchools] = useState<School[]>([]);
    const [degrees, setDegrees] = useState<Dedree[]>([]);
    const [school_name, setschool_name] = useState<string>('');

    const [errors, setErrors] = useState({
        firstname: '',
        lastname: '',
        gender: '',
        samename: '',
        school_id: '',
        degree_id: '',
        year: '',
        sameschool: '',
    });

    const user_id = localStorage.getItem('userid');


    const handleLastNM = (evt: React.ChangeEvent<HTMLInputElement>) => {
        showLastInput(evt.target.value);
        console.log(lastInput);
    }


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

    // const renderHeader = (): JSX.Element => {
    //     return (
    //         <components.Header
    //             title='Give Ranking'
    //             goBack={true}
    //         />
    //     );
    // };

    const verifyToken = localStorage.getItem('token');
    if (!verifyToken) {
        navigate(APP_PREFIX_PATH + "/");
    }

    const renderLogo = (): JSX.Element => {
        return (
            <div>
               
               <div >
            <button
                onClick={() => navigate(APP_PREFIX_PATH + "/student-home")}
            >
                 <img
                    src={require('../assets/other/back.png')}
                    alt='logo'
                    style={{
                        
                        margin: '0 auto',
                        marginBottom: 0,
                        marginTop: 0,
                        width: 30,
                        height: 20,
                    }}
                />
            </button>
        </div>
                <img
                    src={require('../assets/other/EyeRL.png')}
                    alt='logo'
                    style={{
                        margin: '0 auto',
                        marginBottom: 20,
                        marginTop: '0%',
                        width: utils.clcPercentage(375, 30),
                    }}
                />
            </div>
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
                Who are you Ranking?
            </text.H1>
        );
    };


    const handleYourRank = (evt: React.ChangeEvent<HTMLSelectElement>) => {
        // console.log(evt.target.value)
        setRankSelf(evt.target.value);

    }

    const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        setGender(value);

        // Clear the error if a valid option is selected
        if (value.trim() !== '') {
            setErrors((prevErrors) => ({
                ...prevErrors,
                gender: '', // Clear the error for 'gender'
            }));
        }
    };

    const handlesamename = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSamename(e.target.value);
    };

    const handleSameSchool = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        setSameschool(value);  // Corrected function call

        // Clear error when the user selects an option
        if (value) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                sameschool: '',  // Clear error for sameschool
            }));
        }
    };


    const renderInputFields = (): JSX.Element => {

        const fetchSchools = async () => {
            try {
                const response = await axios.get('https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/getschoollist/');
                console.log('API Response:', response.data);
                setSchools(response.data.schools); // Set schools in state
                setschool_name(response.data.school_name); // Set school name
                // Clear any previous error related to fetching schools
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    school_id: '', // Clear the error if data is successfully fetched
                }));
            } catch (error) {
                console.error('Error fetching schools:', error);
                // Set error in state when API call fails
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    school_id: 'Failed to fetch schools. Please try again later.', // Set error message
                }));
            }
        };


        const handleSchoolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
            setSchoolId(Number(e.target.value)); // Convert value to number
            setschool_name(String(e.target.value)); // Convert value to number

        };

        const fetchDegrees = async () => {
            try {
                const response = await axios.get('https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/getdegreelist/');
                setDegrees(response.data.degree);

                // Clear error if data is successfully fetched
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    degree_id: '', // Clear the degree error after successful fetch
                }));
            } catch (error) {
                console.error('Error fetching degrees:', error);
                setDegrees([]); // Ensure state is not undefined or null
                // Set error message for degree_id in case of failure
                setErrors((prevErrors) => ({
                    ...prevErrors,
                    degree_id: 'Failed to fetch degrees. Please try again later.',
                }));
            }
        };

        return (
            <>

                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>First Name</div>
                        <input
                            className='option_area'
                            type="text"
                            placeholder='First Name'
                            name='firstname'
                            value={firstname}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                const value = e.target.value;
                                setFirstname(value);

                                // Clear the error if input is not empty
                                if (value.trim() !== '') {
                                    setErrors((prevErrors) => ({
                                        ...prevErrors,
                                        firstname: '', // Clear the error for 'firstname'
                                    }));
                                }
                            }}
                        />
                    </div>
                </div>
                {errors.firstname && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.firstname}</p>}
                {/* <h1> Name {firstname}</h1> */}
                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>Last Name</div>
                        <input
                            className='option_area'
                            type="text"
                            placeholder='Last Name'
                            name='lastname'
                            value={lastname}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                const value = e.target.value;
                                setLastname(value);

                                // Clear the error if input is not empty
                                if (value.trim() !== '') {
                                    setErrors((prevErrors) => ({
                                        ...prevErrors,
                                        lastname: '', // Clear the error for 'lastname'
                                    }));
                                }

                                // Validate if firstname and lastname are the same
                                if (value.trim() === firstname.trim()) {
                                    setErrors((prevErrors) => ({
                                        ...prevErrors,
                                        lastname: 'First name and Last name cannot be the same',
                                    }));
                                }
                            }}
                        />
                    </div>
                </div>
                {errors.lastname && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.lastname}</p>}

                {/* <h1> Last {lastname}</h1> */}
                {/* <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>Are you ranking your self?</div>
                        <select name="" id="" className='option_area' onChange={handleYourRank}>
                            <option value="">Select </option>
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                        </select>
                    </div>
                </div> */}

                {/* {errors.rankSelf && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.rankSelf}</p>} */}

                {/* <h1> { rankSelf }</h1> */}

                {/* <div >
                    <div className='rank_yourself'>
                        <p>
                            <span>Note : </span>
                            You don’t have to rank yourself and you
                            don’t need to decide now. visit our
                            website EYE-RL.com/FAQ to learn more
                            about this
                        </p>
                    </div> */}
                {/* </div> */}

                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>Gender</div>
                        <select
                            name="gender"
                            id="gender"
                            className="option_area"
                            value={gender} // Optional: set selected value
                            onChange={handleGenderChange}
                        >
                            <option value="">Choose Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                            {/* <option value="notsure">I'm not sure</option> */}
                        </select>
                    </div>
                </div>
                {errors.gender && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.gender}</p>}
                {/* <h1> {gender}     </h1> */}
                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>Is there another person with the exact same name in this class?</div>
                        <select
                            name="samename"
                            id="samename"
                            className='option_area'
                            value={samename}
                            onChange={(e) => {
                                setSamename(e.target.value);  // Directly updating the state inside onChange

                                // Clear error when a valid option is selected
                                if (e.target.value) {
                                    setErrors((prevErrors) => ({
                                        ...prevErrors,
                                        samename: '', // Clear error for samename
                                    }));
                                }
                            }}

                        >
                            <option value="">Select </option>
                            <option value="No">No</option> {/* Assign a value for each option */}
                            <option value="Yes">Yes</option>
                        </select>
                    </div>
                </div>
                {errors.samename && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.samename}</p>}

                {/* <h1> {samename} </h1> */}

                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>School</div>
                        <select
                            name="school"
                            id="school"
                            className="option_area"
                            onChange={handleSchoolChange}
                            onClick={fetchSchools}
                        >
                            <option value="">Select a school</option>
                            {schools.map((data) => (
                                <option key={data.school_id} value={data.school_id}  >

                                    {data.school_name}

                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                {errors.school_id && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.school_id}</p>}

                {/* { <h1>  School ID : {school_id} </h1>}
                { <h1>  School Name : {school_name} </h1>} */}

                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>Degree</div>
                        <select
                            name="degree"
                            id="degree"
                            className="option_area"
                            onClick={fetchDegrees}
                            onChange={(e) => setSelectedDegreeId(Number(e.target.value))}
                        >
                            <option value="">Select a degree</option>
                            {degrees && degrees.map((data) => (
                                <option key={data.degree_id} value={data.degree_id}>
                                    {data.degree_name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {errors.degree_id && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.degree_id}</p>}

                {/* <h1>   Degree ID :  {selectedDegreeId}</h1> */}

                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>Class Year</div>
                        <select name="" id="" className='option_area' value={year} onChange={(e) => setyear((e.target.value))}>
                            {/* <option value="">Select Year</option> */}
                            <option value="2000">2000</option>
                            <option value="2001">2001</option>
                            <option value="2002">2002 </option>
                            <option value="2003">2003 </option>
                            <option value="2004">2004 </option>
                            <option value="2005">2005</option>
                            <option value="2006">2006</option>
                            <option value="2007">2007 </option>
                            <option value="2008">2008</option>
                            <option value="2009">2009</option>
                            <option value="2010">2010</option>
                            <option value="2011">2011 </option>
                            <option value="2012">2012</option>
                            <option value="2013">2013</option>
                            <option value="2014">2014</option>
                            <option value="2015">2015 </option>
                            <option value="2016">2016</option>
                            <option value="2017">2017</option>
                            <option value="2018">2018</option>
                            <option value="2019">2019 </option>
                            <option value="2020">2020</option>
                            <option value="2021">2021</option>
                            <option value="2022">2022</option>
                            <option value="2023">2023 </option>
                            <option value="2024">2024</option>
                            <option value="2025">2025</option>
                            <option value="2026">2026</option>
                            <option value="2027">2027</option>
                        </select>
                    </div>
                </div>
                {errors.year && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.year}</p>}

                {/* <h1> { year }</h1> */}
                <div className='custom-block choose_box'>
                    <div className='chooseInner_box'>
                        <div className='lable_box'>Are you in school with this person?</div>
                        <select
                            name="sameschool"
                            id="sameschool"
                            className="option_area"
                            onChange={handleSameSchool}
                            value={sameschool}
                        >
                            <option value="">Choose</option>
                            <option value="no">No</option>
                            <option value="yes">Yes</option>
                        </select>
                        {/* <h1> { sameschool }</h1> */}
                    </div>
                </div>
                {errors.sameschool && <p style={{ color: 'red', fontSize: '14px', marginTop: '-10px' }}>{errors.sameschool}</p>}

                <div>
                    <div className='rank_yourself'>
                        <p>
                            <span>Note : </span>
                            (you should only rank people who are in
                            your school and you know personally)
                        </p>
                    </div>
                </div>
            </>
        );
    };
    const handleSubmit = () => {

        const newErrors: { firstname: string, lastname: string, gender: string, samename: string, school_id: string, degree_id: string, year: string, sameschool: string } = {
            firstname: '',
            lastname: '',
            gender: '',
            samename: '',
            school_id: '',
            degree_id: '',
            year: '',
            sameschool: '',
        };

        // Validate each required field
        if (!firstname) newErrors.firstname = "Please enter first name";
        if (!lastname) newErrors.lastname = "Please enter last name";
        // if (!rankSelf) newErrors.rankSelf = "Please select if you are ranking yourself";
        if (!gender) newErrors.gender = "Please select gender";
        if (!samename) newErrors.samename = "Please indicate if there's another person with the same name";
        if (!school_id) newErrors.school_id = "Please select school";
        if (!selectedDegreeId) newErrors.degree_id = "Please select degree";
        if (!year) newErrors.year = "Please select class year";
        if (!sameschool) newErrors.sameschool = "Please indicate if you're in the same school as this person";

        // Set errors in state
        // setErrors(newErrors);

        // If there are errors, do not proceed
        if (Object.values(newErrors).some(error => error !== '')) {
            setErrors(newErrors);
            return;
        }

        // Save valid data to localStorage
        localStorage.setItem('f_name', firstname);
        localStorage.setItem('l_name', lastname);
        localStorage.setItem('r_self', rankSelf);
        localStorage.setItem('gender', gender);
        localStorage.setItem('s_name', samename);
        localStorage.setItem('school_id', JSON.stringify(school_id));
        localStorage.setItem('degree_id', JSON.stringify(selectedDegreeId));
        localStorage.setItem('year', year);
        localStorage.setItem('s_school', sameschool);

        // Navigate to the next page
        navigate(APP_PREFIX_PATH + '/ranknow-two');
    };


    const renderButton = (): JSX.Element => {
        return (
            <components.Button
                title='Start Ranking'
                onClick={handleSubmit}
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
            {/* <RankNowTwo data1={firstInput} data2={lastInput} /> */}
            {renderImageBackground()}
            {/* {renderHeader()} */}
            {renderContent()}
        </>
    );
};
