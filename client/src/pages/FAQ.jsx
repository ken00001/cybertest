import { useEffect } from 'react';
import { Link } from 'react-router-dom';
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
                Just hit "Rate Now", type in a classmate's name, and give them a
                score from 1-6 on each question. Everything is 100% anonymous.
                You need to rate at least 6 colleagues for the system to "count"
                them, you can rate up to 100 students.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                2. How much does this cost?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>PopyLi is 100% free for students.</strong>
                <br />
                No credit card.
                <br />
                No hidden fees.
                <br />
                No subscription.
                <br />
                Nothing.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                3. Can it damage my reputation if someone personally dislikes me?
                What stops harassment, revenge-rating, or targeted negativity?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Our system is built specifically <strong>to prevent personal bias or
                negativity from influencing your aggregated result.</strong> Here's how we
                protect you:
                <br />
                <br />
                <strong>Your data is never public.</strong>
                <br />
                No one - not classmates, not employers, not universities - ever
                sees individual comments or scores.
                <br />
                <br />
                <strong>No single person's rating can meaningfully impact your result.</strong>
                <br />
                Your insights only come from large-scale patterns across many
                different peers.
                <br />
                <br />
                <strong>Ratings must pass strict statistical checks to be counted.</strong>
                <br />
                Unbalanced, extreme, or obviously manipulative ratings are
                automatically flagged and removed.
                <br />
                <br />
                <strong>Written critiques are analyzed for patterns, not taken literally.</strong>
                <br />
                We look for consistency across groups, not isolated comments.
                <br />
                <br />
                A single friend group cannot artificially inflate someone's score
                - and a single disgruntled person cannot tank anything.
                <br />
                <br />
                <strong>Abuse is not tolerated.</strong>
                <br />
                If someone writes something derogatory, discriminatory, or
                harassing, they are permanently banned from voting, and their
                comments and ratings are deleted.
                <br />
                <br />
                <strong>Only strong, repeated patterns become part of your final
                aggregated insights.</strong>
                <br />
                <br />
                Peer-rating systems work because they wash out extremes.
                <br />
                If you genuinely lift teams, many people see it.
                <br />
                If you consistently make collaboration difficult, many people
                see that too.
                <br />
                <br />
                Your results reflect the real, broad consensus - not
                isolated opinions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                4. Can I opt out of being rated?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>No.</strong> Just like you cannot stop people from writing restaurant
                reviews, teacher reviews, or sharing their real experiences with
                others, individuals are legally allowed to express opinions about
                collaborative work.
                <br />
                <br />
                But here's what makes PopyLi fundamentally different (and
                much safer):
                <br />
                <br />
                <strong>Your data is never public.</strong>
                <br />
                No one ever sees individual comments or scores.
                <br />
                <br />
                <strong>Everything anonymized.</strong>
                <br />
                We detach every rating from the person who submitted it.
                <br />
                <br />
                <strong>Only aggregated insights are shown, and only if statistically
                valid.</strong>
                <br />
                <br />
                You're never exposed to "thin data" or one-off opinions.
                <br />
                <br />
                <strong>You are protected from public judgment.</strong>
                <br />
                Unlike social media reviews or RateMyProfessor-style posts,
                nothing you receive is visible on the internet.
                <br />
                <br />
                So, while you cannot stop others from rating their real
                experience with you, <strong>PopyLi protects you far more than any open
                public platform.</strong>
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                5. Is this a popularity contest? Is this like "hot-or-not"?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No - and here is why this is different:
                <br />
                <br />
                <strong>Nothing is public.</strong>
                <br />
                No public rankings, no public lists, no "top students", no
                visible scores.
                <br />
                <br />
                <strong>Ratings cover teamwork, reliability, initiative, and collaboration - not looks or popularity.</strong>
                <br />
                <br />
                <strong>Patterns matter, not isolated opinions.</strong>
                <br />
                You can have a few people who love you or dislike you- that isn't
                what the system measures- <strong>Only broad, repeated, consistent
                patterns across many peers are used.</strong>
                <br />
                <br />
                <strong>The system is built by organizational psychologists, not a social media company.</strong>
                <br />
                This is not gamified or designed for attention - it's built for
                fairness, accuracy, and privacy.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                6. Are universities involved? Can they stop me from using this?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                No. Universities are not partners, cannot access the system, and
                have no control over it.
                <br />
                <br />
                While some universities try to block access to PopyLi you can
                always use it on your phone-minimum ratings take about five
                minutes. Schools can't access your results or comments, and
                employers only see aggregated, anonymized insights processed
                securely by our system.
                <br />
                <br />
                This is <strong>student-powered</strong>, not old school-powered.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                7. Can I give all my friends high scores?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Not really. To keep things fair, ratings need to be balanced. If
                all your scores look the same, our system will flag and ignore
                them.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                8. What should I do if I take classes with more than one class
                year or major?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Use the group where you spend the most time and know people best.
                The more you've worked with someone, the more accurate your
                ratings will be.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                9. Can I change a rating later?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Yup! Go to "People Rated", pick the person, and update your
                score anytime before the deadline.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                10. Until when can I rate or change my ratings?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Ratings close each summer at the end of the academic year. After
                that, everything locks in.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                11. What is the "My Rating" option?
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Coming soon! Regular users will be able to see some of the average
                ratings and feedback their classmates gave them – always
                anonymously. This will give you insight into how others see you as
                a teammate and collaborator. More details will be released soon.
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 rounded-lg">
            <p className="text-gray-700 text-center">
              <Link
                to="/terms"
                className="text-primary font-semibold hover:underline"
              >
                Our Terms and Conditions
              </Link>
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

