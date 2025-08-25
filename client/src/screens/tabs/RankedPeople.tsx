import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import "./RankedPeople.css";

import { text } from '../../text';
import { APP_PREFIX_PATH, URLS } from '../../config';
import { hooks } from '../../hooks';
import { utils } from '../../utils';
import { svg } from '../../assets/svg';
import { theme } from '../../constants';
import { components } from '../../components';

interface Person {
    id: number;
    first_name: string;
    last_name: string;
    ranking_user_id: number;
}

export const RankedPeople: React.FC = () => {
    const navigate = hooks.useNavigate();
    const location = useLocation();
    const { pathname } = useLocation();

    const verifyToken = localStorage.getItem('token');
    if (!verifyToken) {
        navigate(APP_PREFIX_PATH + "/");
    }

    const [loading, setLoading] = useState(false);
    const [emblaRef, emblaApi] = useEmblaCarousel();
    const [activeIndex, setActiveIndex] = useState(0);
    const [coursesData, setCoursesData] = useState([]);
    const [bannersData, setBannersData] = useState([]);
    const [categoriesData, setCategoriesData] = useState([]);
    const [people, setPeople] = useState<Person[]>([]);

    useEffect(() => {
        const scrollToTop = () => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
        };

        scrollToTop();
    }, [pathname]);

    const handleSlideChange = () => {
        if (emblaApi) {
            setActiveIndex(emblaApi.selectedScrollSnap());
        }
    };

    useEffect(() => {
        if (emblaApi) {
            emblaApi.on('select', handleSlideChange);
        }
    }, [emblaApi]);

    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        setLoading(true);

        try {
            const results = await Promise.allSettled([
                axios.get(URLS.GET_COURSES),
                axios.get(URLS.GET_CATEGORIES),
                axios.get(URLS.GET_BANNERS),
            ]);

            const coursesResponse = results[0];
            const categoriesResponse = results[1];
            const bannersResponse = results[2];

            if (coursesResponse.status === 'fulfilled') {
                setCoursesData(coursesResponse.value.data.courses);
            } else {
                console.error('Error fetching courses:', coursesResponse.reason);
            }

            if (categoriesResponse.status === 'fulfilled') {
                setCategoriesData(categoriesResponse.value.data.categories);
            } else {
                console.error('Error fetching categories:', categoriesResponse.reason);
            }

            if (bannersResponse.status === 'fulfilled') {
                setBannersData(bannersResponse.value.data.banners);
            } else {
                console.error('Error fetching banners:', bannersResponse.reason);
            }
        } catch (error) {
            console.error('Unexpected error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const user_id = localStorage.getItem('userid');

        const getPeople = async () => {
            try {
                const response = await axios.get(
                    `https://meribhiapp.com/2024/ranking_eyerl/server/ranknow/api/getpeople?user_id=${user_id}`
                );
                // console.log(response.data.people);
                if (response.data.success) {
                    console.log(response.data.people);
                    setPeople(response.data.people);
                }
            } catch (error) {
                console.error('Error:', error);
            }
        };

        getPeople();
    }, []);

    const renderImageBackground = (): JSX.Element => {
        return <components.Background version={1} />;
    };

    const renderTopBlock = (): JSX.Element => {
        return (
            <>
                <div
                    className="container"
                    style={{ marginBottom: 20 }}
                >
                    <div
                        className="custom-block"
                        style={{ padding: 20 }}
                    >
                        <div style={{ ...utils.rowCenter(), marginBottom: 4 }}>
                            <img
                                src={require('../../assets/other/EyeRL.png')}
                                alt="logo"
                                style={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 12,
                                    marginRight: 10,
                                    marginBottom: 4,
                                    cursor: "pointer",
                                }}
                            />
                        </div>
                        {/* <text.T14
                            style={{ color: theme.colors.bodyTextColor, marginBottom: 12 }}
                        >
                            List of ranked people
                        </text.T14> */}
                        <div>
                            <div
                                className="student_rank_btns"
                                style={{ marginRight: 8 }}
                            >
                                <button
                                    onClick={() => {
                                        navigate(APP_PREFIX_PATH + "/rank-now");
                                    }}
                                >
                                    <p>Rank Now</p>
                                    {/* <svg.RankNowSvg /> */}
                                </button>
                                <button
                                    onClick={() => {
                                        navigate(APP_PREFIX_PATH + "/ranked-people");
                                    }}
                                >
                                    <p>People Ranked</p>
                                    {/* <svg.RankPeopleSvg /> */}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
    {people
        .slice() // Creates a shallow copy of the array
        .reverse() // Reverses the copy
        .map((person) => (
            <div>
            <Link
             className="people_boxes"
                key={person.ranking_user_id}
                to={APP_PREFIX_PATH + `/rankupdateOne/${person.ranking_user_id}`}
                style={{ textDecoration: 'none' , backgroundColor:'#ad739f'}} // Ensures full area is clickable and removes default link styling
            >
                
                    <ul style={{}}>
                        <li >
                            <h2 >{person.first_name} {person.last_name}</h2>
                        </li>
                    </ul>
            </Link>
            </div>
        ))}
</div>
            </>
        );
    };

    const renderContent = (): JSX.Element => {
        return (
            <main>
                {renderImageBackground()}
                {renderTopBlock()}
            </main>
        );
    };

    return (
        <>
            {renderContent()}
        </>
    );
};
