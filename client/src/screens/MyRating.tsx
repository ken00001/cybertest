import React from "react";
import { hooks } from "../hooks";
import Card from "../components/Card";
import { components } from "../components";

export const MyRating: React.FC = () => {
  const navigate = hooks.useNavigate();

  const renderTopBlock = (): JSX.Element => {
    return (
      <div className="flex flex-col items-center px-5 gap-2">
        <components.AppHeader />
      </div>
    );
  };

  const renderContent = (): JSX.Element => {
    return (
      <div className="px-5 py-4">
        <Card className="mb-6 p-6 text-center">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-yellow-100 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Coming Soon
            </h1>
            <p className="text-gray-600 text-lg">
              Your personal Popyli rating feature is coming soon
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Get Access to Your Rating
          </h2>

          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed">
              We're working hard to bring you the ability to view your own
              PopyLi rating. This feature will allow you to see how your peers
              have rated you across different categories.
            </p>

            <div>
              <h3 className="font-semibold mb-2">How to Get Access:</h3>
              <ol className="space-y-2 list-decimal list-inside">
                <li>
                  Visit our website at{" "}
                  <a
                    href="https://PopyLi.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline"
                  >
                    PopyLi.com
                  </a>
                </li>
                <li>
                  Check for updates on when this feature becomes available
                </li>
                <li>
                  Contact us at{" "}
                  <a
                    href="mailto:Contact@PopyLi.com"
                    className="text-primary font-semibold hover:underline"
                  >
                    Contact@PopyLi.com
                  </a>
                  . if you have any questions
                </li>
              </ol>
            </div>

            <div className="text-center mt-6">
              <a
                href="https://PopyLi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Visit PopyLi.com
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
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
