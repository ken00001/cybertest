import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import useEmblaCarousel from 'embla-carousel-react';
import { apiService } from '../../config/api';

import { URLS } from '../../config';
import Button from '../../components/Button';
import { hooks } from '../../hooks';
import "./RankedPeople.css";

interface Person {
  ranking_user_id: number;
  first_name: string;
  last_name: string;
}

export const RankedPeople: React.FC = () => {
  const navigate = hooks.useNavigate();
  const { pathname } = useLocation();

  const verifyToken = localStorage.getItem('token');
  if (!verifyToken) {
    navigate("/");
  }

  const handleMyRating = () => {
    navigate("/my-rating");
  };

  const handleLogOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userid');
    navigate('/');
  };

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
        apiService.get(URLS.GET_COURSES),
        apiService.get(URLS.GET_CATEGORIES),
        apiService.get(URLS.GET_BANNERS),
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
      if (!user_id) {
        console.error('No user_id found in localStorage');
        setPeople([]);
        return;
      }

      setLoading(true);
      try {
        console.log('Fetching people for user_id:', user_id);
        const response = await apiService.getPeople(user_id);
        console.log('API Response:', response.data);
        
        if (response.data.success) {
          console.log('People data:', response.data.people);
          setPeople(response.data.people || []);
        } else {
          console.error('API returned success: false', response.data);
          setPeople([]);
        }
      } catch (error) {
        console.error('Error fetching people:', error);
        setPeople([]);
      } finally {
        setLoading(false);
      }
    };

    getPeople();
  }, []);

  const renderTopBlock = (): JSX.Element => {
    return (
      <div className='flex flex-col gap-6 px-5'>
        <div className='flex flex-col items-center gap-2'>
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
                title="Rate Now"
                onClick={() => navigate("/rank-now")}
                size="sm"
                variant='fill'
                fullWidth
                className='bg-primary'
              />
              <Button
                title="People Rated"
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

        <div className='grid grid-cols-2 gap-2'>
          {loading ? (
            <div className="col-span-2 text-center py-4">
              <div className="text-gray-500">Loading rated people...</div>
            </div>
          ) : people.length === 0 ? (
            <div className="col-span-2 text-center py-4">
              <div className="text-gray-500">No people have been rated yet.</div>
              <div className="text-sm text-gray-400 mt-1">Start by rating someone using the "Rate Now" button above.</div>
            </div>
          ) : (
            people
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
              ))
          )}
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
