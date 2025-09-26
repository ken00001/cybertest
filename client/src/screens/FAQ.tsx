import React from 'react';
import { Link } from 'react-router-dom';
import { hooks } from '../hooks';
import Button from '../components/Button';
import Card from '../components/Card';
import { components } from '../components';

export const FAQ: React.FC = () => {
  const navigate = hooks.useNavigate();

  const handleMyRating = () => {
    navigate("/my-rating");
  };

  const renderTopBlock = (): JSX.Element => {
    return (
      <div className='flex flex-col items-center px-5 gap-2'>
        <components.AppHeader />
      </div>
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <div className='px-5 py-4'>
        <Card className='mb-6 p-6'>
          <h1 className='text-2xl font-bold text-gray-800 mb-4'>Welcome to PopyLi</h1>
          <p className='text-gray-700 leading-relaxed mb-6'>
            With PopyLi, students shape the future of hiring. Anonymous peer ratings highlight who's a great teammate and employee and who isn't. We partner with forward-thinking employers to make hiring more transparent, fair, and human.
          </p>
        </Card>

        <Card className='p-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-4'>Frequently Asked Questions</h2>
          
          <div className='space-y-6'>
            <div>
              <h3 className='text-lg font-semibold text-gray-800 mb-2'>1. How do I use PopyLi?</h3>
              <p className='text-gray-700 leading-relaxed'>
                Tap <strong>Rate Now</strong>, enter a classmate's name, and score them from 1–6 on each question. Ratings are always anonymous.
              </p>
            </div>

            <div>
              <h3 className='text-lg font-semibold text-gray-800 mb-2'>2. How many people can I rate?</h3>
              <p className='text-gray-700 leading-relaxed'>
                You must rate at least 6 classmates before the semester deadline for your ratings to count. You can rate up to 100 classmates.
              </p>
            </div>

            <div>
              <h3 className='text-lg font-semibold text-gray-800 mb-2'>3. Can I just give all my friends high scores?</h3>
              <p className='text-gray-700 leading-relaxed'>
                No. Ratings must be balanced. If all your scores are too similar, our system may flag and exclude them.
              </p>
            </div>

            <div>
              <h3 className='text-lg font-semibold text-gray-800 mb-2'>4. Can I change a rating later?</h3>
              <p className='text-gray-700 leading-relaxed'>
                Yes. Go to <strong>People Rated</strong>, select the person, and update your score.
              </p>
            </div>

            <div>
              <h3 className='text-lg font-semibold text-gray-800 mb-2'>5. Until when can I rate or change my ratings?</h3>
              <p className='text-gray-700 leading-relaxed'>
                Ratings close each summer at the end of the academic year.
              </p>
            </div>

            <div>
              <h3 className='text-lg font-semibold text-gray-800 mb-2'>6. Why do you ask about minority status, and will it affect my rating?</h3>
              <p className='text-gray-700 leading-relaxed'>
                Research shows peer ratings can sometimes contain bias against minority groups. We collect this information only to detect and correct for possible bias using statistical models. Being a minority (or not) does not automatically raise or lower your score.
              </p>
            </div>
          </div>

          <div className='mt-8 p-4 rounded-lg'>
            <p className='text-gray-700 text-center'>
              <a href="/terms" className='text-primary font-semibold hover:underline'>Our Terms and Conditions</a>. Check out more on our website at <a href="https://PopyLi.com" target="_blank" rel="noopener noreferrer" className='text-primary font-semibold hover:underline'>PopyLi.com</a> for more information.
            </p>
          </div>
        </Card>
      </div>
    );
  };

  return (
    <main>
      {renderTopBlock()}
      {renderContent()}
    </main>
  );
};

export default FAQ;
