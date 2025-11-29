import { useEffect } from 'react';
import Layout from '../components/layout/Layout';
import Header from '../components/layout/Header';
import Card from '../components/ui/Card';

export default function FAQ() {
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead');
    }
  }, []);

  return (
    <Layout>
      <Header />
      <div className="py-4">
        <Card className="mb-6 p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Welcome to PopyLi
          </h1>
          <p className="text-gray-700 leading-relaxed mb-6">
            With PopyLi, students shape the future of hiring. Anonymous peer
            ratings highlight who's a great teammate and employee and who isn't.
            We partner with forward-thinking employers to make hiring more
            transparent, fair, and human.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                1. How do I use PopyLi?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Tap <strong>Rate Now</strong>, enter a classmate's name, and
                score them from 1–6 on each question. Ratings are always
                anonymous.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                2. How many people can I rate?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You must rate at least 6 classmates before the semester deadline
                for your ratings to count. You can rate up to 100 classmates.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                3. Can I give all my friends high scores?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No. Ratings must be balanced. If all your scores are too
                similar, our system may flag and exclude them.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                4. Can I change a rating later?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Yes. Go to <strong>People Rated</strong>, select the person, and
                update your score.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                5. Until when can I rate or change my ratings?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ratings close each summer at the end of the academic year.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                6. How do you use the written critique?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We use the written comments to gain deeper insight into each
                person beyond the rating scale. Our psychologists review the
                written feedback to identify potential group biases and to build
                a fuller understanding of each individual’s behavior and
                reputation within their peer group.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                7. Can I write whatever I want in the critique?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                You’re free to share honest feedback- even strong or critical
                opinions- as long as it remains respectful. Derogatory,
                discriminatory, or foul language is not tolerated. Any user who
                uses such language toward another individual will be permanently
                banned from rating others (but will still be rated by their
                peers).
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 rounded-lg">
            <p className="text-gray-700 text-center">
              <a
                href="/terms"
                className="text-primary font-semibold hover:underline"
              >
                Our Terms and Conditions
              </a>
              . For more information check our website at{" "}
              <a
                href="https://PopyLi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-semibold hover:underline"
              >
                PopyLi.com
              </a>
              .
            </p>
          </div>
        </Card>
      </div>
    </Layout>
  );
}

