import { useMemo, useState } from 'react';
import Layout from '../components/layout/Layout';
import Select from '../components/ui/Select';

const staticSchools = [
  { school_name: 'Toronto Metropolitan University', school_id: 1 },
  { school_name: 'University of Toronto', school_id: 2 },
  { school_name: 'York University', school_id: 3 },
  { school_name: "Queen's University", school_id: 4 },
];

const staticDegrees = [
  { degree_name: 'JD', degree_id: 1 },
  { degree_name: 'MBA', degree_id: 2 },
  { degree_name: 'Engineering', degree_id: 3 },
  { degree_name: 'Computer Science', degree_id: 4 },
];

export default function StudentRegister() {
  const schools = staticSchools;
  const degrees = staticDegrees;

  const [school_id, setSchoolId] = useState(null);
  const [schoolError, setSchoolError] = useState('');
  const [degree_id, setDegreeId] = useState(null);
  const [degreeError, setDegreeError] = useState('');
  const [classYear, setClassYear] = useState('2025');
  const [classError, setClassError] = useState('');

  const classYearOptions = useMemo(
    () =>
      Array.from({ length: 101 }, (_, i) => {
        const yearValue = (2000 + i).toString();
        return { value: yearValue, label: yearValue };
      }),
    []
  );

  return (
    <Layout>
      <div className='w-full'>
        <div className="text-left">
          <a
            href="https://PopyLi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold hover:underline text-sm"
          >
            PopyLi.com
          </a>
        </div>
        <div className="flex justify-center">
          <img
            src="/EyeRL.png"
            alt="PopyLi logo"
            style={{ margin: '10% auto 20px', width: '25%' }}
          />
        </div>
        <div className="space-y-1 mb-8">
          <h2 className="text-2xl font-bold text-center font-league-spartan-bold">
            Anonymously Rate Your Classmates
          </h2>
        </div>
        <div>
          <div className="space-y-5">
            <Select
              label="School"
              placeholder="Select a school"
              className="mb-4"
              value={school_id ?? ''}
              onChange={(value) => {
                const selectedSchoolId = Number(value);
                setSchoolId(selectedSchoolId);
                if (selectedSchoolId) {
                  setSchoolError('');
                }
              }}
              options={schools.map((school) => ({
                value: school.school_id,
                label: school.school_name,
              }))}
              error={schoolError}
              required
            />
            <Select
              label="Degree"
              placeholder="Select a degree"
              className="mb-4"
              value={degree_id ?? ''}
              onChange={(value) => {
                const selectedDegreeId = Number(value);
                setDegreeId(selectedDegreeId);
                if (selectedDegreeId) {
                  setDegreeError('');
                }
              }}
              options={degrees.map((degree) => ({
                value: degree.degree_id,
                label: degree.degree_name,
              }))}
              error={degreeError}
              required
            />
            <Select
              label="Class of"
              placeholder="Select graduation year"
              className="mb-4"
              value={classYear}
              onChange={(value) => {
                setClassYear(String(value));
                if (value) {
                  setClassError('');
                }
              }}
              options={classYearOptions}
              error={classError}
              required
            />
          </div>
          <button
            type="button"
            className="rounded-full text-center font-medium uppercase tracking-wide transition-all duration-200 ease-in-out user-select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 w-full h-14 px-6 py-2 text-lg bg-primary text-white shadow-[2px_2px_4px_rgba(0,0,0,0.25),-2px_-2px_4px_rgba(255,255,255,0.9)] focus:ring-primary mt-8"
          >
            Continue
          </button>
        </div>
      </div>
    </Layout>
  );
}

