import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { Button } from '../../components/Button';
import "./StudentHome.css";

import { URLS } from '../../config';
import { hooks } from '../../hooks';
import { utils } from '../../utils';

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
    navigate("/");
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

  const renderTopBlock = (): JSX.Element => {
    return (
      <div className='flex flex-col items-center px-5'>
        <div className="flex justify-center items-center mb-1">
          <img
            src={require('../../assets/other/EyeRL.png')}
            alt='logo'
            className="w-24 h-24 rounded-xl mr-2.5 mb-1 cursor-pointer"
          />
        </div>
        <div className='w-full'>
          <div className='flex justify-center items-center gap-2'>
            <Button
              title="Rank Now"
              onClick={() => navigate("/rank-now")}
              size="sm"
              fullWidth={true}
            />
            <Button
              title="People Ranked"
              onClick={() => navigate("/ranked-people")}
              size="sm"
              fullWidth={true}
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
