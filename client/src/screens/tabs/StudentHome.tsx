import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import "./StudentHome.css";

import { text } from '../../text';
import { APP_PREFIX_PATH, URLS } from '../../config';
import { hooks } from '../../hooks';
import { utils } from '../../utils';
import { svg } from '../../assets/svg';
import { theme } from '../../constants';
import { components } from '../../components';


export const StudentHome: React.FC = () => {
    const navigate = hooks.useNavigate();
    const location = useLocation();
    const { pathname } = useLocation();
    
    const [loading, setLoading] = useState(false);
    const [emblaRef, emblaApi] = useEmblaCarousel();
    const [activeIndex, setActiveIndex] = useState(0);
    const [coursesData, setCoursesData] = useState([]);
    const [bannersData, setBannersData] = useState([]);
    const [categoriesData, setCategoriesData] = useState([]);

    const verifyToken = localStorage.getItem('token');
    if (!verifyToken) {
        navigate(APP_PREFIX_PATH + "/");
    }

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

    const renderImageBackground = (): JSX.Element => {
        return <components.Background version={1} />;
    };

    // const renderBottomTabBar = (): JSX.Element => {
    //     return <components.BottomTabBar />;
    // };

    const renderTopBlock = (): JSX.Element => {
        return (
            <div
                className='container'
                style={{ marginBottom: 20 }}
            >
                <div
                    className='custom-block'
                    style={{ padding: 20 }}
                >
                    <div style={{ ...utils.rowCenter(), marginBottom: 4 }}>
                        <img
                            src={require( '../../assets/other/EyeRL.png')}
                            alt='logo'
                            // onClick={()=>navigate(APP_PREFIX_PATH + "/student-register")}
                            style={{
                                width: 48,
                                height: 48,
                                borderRadius: 12,
                                marginRight: 10,
                                marginBottom: 4,
                                cursor:"pointer"
                            }}
                        />
                    </div>
                    {/* <text.T14
                        style={{ color: theme.colors.bodyTextColor, marginBottom: 12 }}
                    >
                        Start Ranking to your classmates .
                    </text.T14> */}
                    <div>
                        <div className='student_rank_btns' style={{ marginRight: 8 }}>
                            <button onClick={() => { navigate(APP_PREFIX_PATH + "/rank-now") }}>
                            <p>Rank Now</p>
                            </button>
                            <button onClick={()=>{navigate(APP_PREFIX_PATH + "/ranked-people")}}>
                                <p>People Ranked</p>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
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
            {/* {renderBottomTabBar()} */}
        </>
    );
};
