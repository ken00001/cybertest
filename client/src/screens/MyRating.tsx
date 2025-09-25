import React from 'react';
import { Link } from 'react-router-dom';
import { hooks } from '../hooks';
import Button from '../components/Button';
import Card from '../components/Card';

export const MyRating: React.FC = () => {
  const navigate = hooks.useNavigate();

  const handleLogOut = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userid');
    navigate('/');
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
              onClick={() => navigate("/faq")}
              size="sm"
              variant='fill'
              fullWidth
            />
            <Button
              title="My Rating"
              size="sm"
              variant='fill'
              fullWidth
              className='bg-primary'
            />
          </div>
        </div>
      </div>
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <div className='px-5 py-4'>
        <Card className='mb-6 p-6 text-center'>
          <div className='mb-6'>
            <div className='w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center'>
              <svg className='w-8 h-8 text-yellow-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
              </svg>
            </div>
            <h1 className='text-2xl font-bold text-gray-800 mb-2'>Coming Soon</h1>
            <p className='text-gray-600 text-lg'>
              Your personal PopyLi rating feature is currently under development
            </p>
          </div>
        </Card>

        <Card className='p-6'>
          <h2 className='text-xl font-bold text-gray-800 mb-4'>Get Access to Your Rating</h2>
          
          <div className='space-y-4'>
            <p className='text-gray-700 leading-relaxed'>
              We're working hard to bring you the ability to view your own PopyLi rating. This feature will allow you to see how your peers have rated you across different categories.
            </p>
            
            <div>
              <h3 className='font-semibold mb-2'>How to Get Access:</h3>
              <ol className='space-y-2 list-decimal list-inside'>
                <li>Visit our website at <a href="https://PopyLi.com" target="_blank" rel="noopener noreferrer" className='text-primary font-semibold hover:underline'>PopyLi.com</a></li>
                <li>Check for updates on when this feature becomes available</li>
                <li>Follow our social media for announcements</li>
                <li>Contact us if you have any questions</li>
              </ol>
            </div>

            <div>
              <h3 className='font-semibold text-gray-800 mb-2'>What You'll Be Able to See:</h3>
              <ul className='text-gray-700 space-y-1 list-disc list-inside'>
                <li>Your overall PopyLi rating score</li>
                <li>Breakdown by different categories</li>
                <li>How you compare to your peers</li>
                <li>Trends in your ratings over time</li>
              </ul>
            </div>

            <div className='text-center mt-6'>
              <a 
                href="https://PopyLi.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className='inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200'
              >
                Visit PopyLi.com
                <svg className='ml-2 w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14' />
                </svg>
              </a>
            </div>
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

export default MyRating;
