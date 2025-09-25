import React from 'react';
import { Link } from 'react-router-dom';
import { hooks } from '../hooks';
import Button from '../components/Button';
import Card from '../components/Card';

export const FAQ: React.FC = () => {
  const navigate = hooks.useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userid');
    navigate('/');
  };

  const handleMyRating = () => {
    navigate("/my-rating");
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
            src={require('../assets/other/EyeRL.png')}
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
              className='bg-primary'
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
                Tap Rate Now, enter a classmate's name, and score them from 1–6 on each question. Ratings are always anonymous.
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
                Yes. Go to People Rated, select the person, and update your score.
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
              Check out our website at <a href="https://PopyLi.com" target="_blank" rel="noopener noreferrer" className='text-primary font-semibold hover:underline'>PopyLi.com</a> for more information.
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
