import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import axios from 'axios';

import { URLS } from '../../config';
import Button from '../../components/Button';
import { hooks } from '../../hooks';
import "./RankedPeople.css";

interface Person {
  id: number;
  first_name: string;
  last_name: string;
  ranking_user_id: number;
}

export const RankedPeople: React.FC = () => {
  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const verifyToken = localStorage.getItem('token');
  if (!verifyToken) {
    navigate("/");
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

  const renderTopBlock = (): JSX.Element => {
    return (
      <div className='flex flex-col gap-6 px-5'>
        <div className='flex flex-col items-center gap-2'>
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
                size="sm"
                variant='fill'
                fullWidth
              />
              <Button
                title="My Rating"
                size="sm"
                variant='fill'
                fullWidth
              />
            </div>
          </div>
        </div>

        <div className='grid grid-cols-2 gap-2'>
          {people
            .slice()
            .sort((a, b) => a.first_name.localeCompare(b.first_name))
            .map((person) => (
              <Link
                key={person.ranking_user_id}
                to={`/rankupdateOne/${person.ranking_user_id}`}
              >
                <Button
                  title={`${person.first_name} ${person.last_name}`}
                  onClick={() => navigate(`/rankupdateOne/${person.ranking_user_id}`)}
                  size="sm"
                  className='px-2'
                  fullWidth
                />
              </Link>
            ))}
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
