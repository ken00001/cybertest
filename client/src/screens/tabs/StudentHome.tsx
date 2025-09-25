import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import useEmblaCarousel from 'embla-carousel-react';
import { URLS } from '../../config';
import { hooks } from '../../hooks';
import Button from '../../components/Button';
import "./StudentHome.css";

export const StudentHome: React.FC = () => {
  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const [loading, setLoading] = useState(false);
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const [activeIndex, setActiveIndex] = useState(0);
  const [coursesData, setCoursesData] = useState([]);
  const [bannersData, setBannersData] = useState([]);
  const [categoriesData, setCategoriesData] = useState([]);

  const verifyToken = localStorage.getItem('token');
  if (!verifyToken) {
    navigate("/");
  }

  const handleLogOut = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const handleMyRating = () => {
    navigate("/my-rating");
  };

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

  const renderTopBlock = (): JSX.Element => {
    return (
      <div className='flex flex-col items-center px-5 gap-2'>
        <div className='w-full flex justify-end mb-2'>
          <button
            onClick={handleLogOut}
            className='px-4 py-2 text-sm font-bold text-primary bg-transparent border border-primary rounded-lg hover:bg-primary hover:text-white transition-colors duration-200'
          >
            Log Off
          </button>
        </div>
        
        <Link to="/student-home" className='cursor-pointer'>
          <img
            src={require('../../assets/other/EyeRL.png')}
            alt='logo'
            className="w-24 h-24 rounded-xl"
          />
        </Link>
        <div className='w-full'>
          <div className='grid grid-cols-2 gap-2'>
            <Button
              title="Rank Now"
              onClick={() => navigate("/rank-now")}
              size="sm"
              variant='fill'
              fullWidth
              className='bg-primary'
            />
            <Button
              title="People Ranked"
              onClick={() => navigate("/ranked-people")}
              size="sm"
              variant='fill'
              fullWidth
            />
            <Button
              title="FAQ"
              onClick={() => navigate("/faq")}
              size="sm"
              variant='fill'
              fullWidth
            />
            <Button
              title="My Rating"
              onClick={handleMyRating}
              size="sm"
              variant='fill'
              fullWidth
            />
          </div>
        </div>
      </div>
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <main>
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
