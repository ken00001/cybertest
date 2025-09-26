import React, { useEffect } from 'react';
import Button from './Button';

interface TermsAndConditionsProps {
  onAgree: () => void;
}

export const TermsAndConditions: React.FC<TermsAndConditionsProps> = ({ onAgree }) => {
  useEffect(() => {
    // Prevent overscroll refresh on iOS Safari
    const preventOverscroll = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      
      const touch = e.touches[0];
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      
      // If at the top and trying to scroll up, prevent it
      if (scrollTop === 0 && touch.clientY > touch.clientY) {
        e.preventDefault();
      }
    };

    // Prevent pull-to-refresh on mobile
    const preventPullToRefresh = (e: Event) => {
      e.preventDefault();
    };

    // Add touch event listeners to prevent overscroll
    document.addEventListener('touchstart', preventOverscroll, { passive: false });
    document.addEventListener('touchmove', preventOverscroll, { passive: false });
    document.addEventListener('gesturestart', preventPullToRefresh, { passive: false });

    // Initial scroll to top
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, 50);
    
    setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, 300);

    // Cleanup event listeners
    return () => {
      document.removeEventListener('touchstart', preventOverscroll);
      document.removeEventListener('touchmove', preventOverscroll);
      document.removeEventListener('gesturestart', preventPullToRefresh);
    };
  }, []);

  return (
    <div 
      className="min-h-screen bg-gray-50 flex items-center justify-center"
      style={{
        overscrollBehavior: 'none',
        touchAction: 'pan-y',
        WebkitOverflowScrolling: 'touch'
      }}
    >
      <div 
        className="h-screen max-w-4xl w-full overflow-hidden"
        style={{
          overscrollBehavior: 'none',
          touchAction: 'pan-y'
        }}
      >
        <div className="bg-primary text-white p-6">
          <h1 className="text-2xl font-bold text-center">Terms & Conditions</h1>
          <p className="text-blue-100 text-center text-sm mt-1">
            Please read and agree to our terms and conditions.
          </p>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto">
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">1. Anonymity First</h2>
              <p className="text-gray-700 leading-relaxed">
                All ratings on PopyLi are 100% anonymous. Your name will never be attached to the ratings you give, and no one — not even the companies we partner with — will know that you used PopyLi.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">2. Your Data, Your Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                We take privacy seriously. Any information you provide stays within PopyLi. We do not sell, share, or give your personal information to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">3. Fair Use</h2>
              <p className="text-gray-700 leading-relaxed">
                PopyLi is designed to capture honest, balanced ratings. Attempts to manipulate the system — like giving everyone the same score or rating only friends — may result in your ratings being excluded.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">4. Partnerships</h2>
              <p className="text-gray-700 leading-relaxed">
                We partner with companies and employers to help them understand workplace compatibility. They may receive insights based on aggregated and anonymized data, but never your personal details or individual ratings.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">5. Changes to These Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                PopyLi may update these Terms & Conditions from time to time. If we do, we'll let you know within the app.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">6. Contact Us</h2>
              <p className="text-gray-700 leading-relaxed">
                If you have questions or concerns, reach out at <a href="mailto:Contact@PopyLi.com" className="text-primary">Contact@PopyLi.com</a>
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 border-t">
          <div className="flex justify-center">
            <Button
              title="I Agree"
              variant='fill'
              onClick={onAgree}
              fullWidth
            />
          </div>
          <p className="text-xs text-gray-500 text-center mt-3">
            By clicking "I Agree", you acknowledge that you have read and understood these terms and conditions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
