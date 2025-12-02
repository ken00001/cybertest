import React from 'react';
import PropTypes from 'prop-types';

const RatingSlider = ({
  value,
  onChange,
  min = 1,
  max = 6,
  step = 1,
  label,
  className = '',
  showSelectedRating = true,
  selectedRatingText = 'Selected Rating'
}) => {
  const handleChange = (event) => {
    onChange(Number(event.target.value));
  };

  // Generate array of numbers for labels
  const labels = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  return (
    <div className={`w-full ${className}`}>
      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #5938CC;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #5938CC;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
      `}</style>
      {label && (
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          {label}
        </label>
      )}

      <div className='mb-4'>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className='w-full h-2.5 bg-gradient-to-r from-[#DEDEDE] to-[#F2F2F2] bg-[#FAFAFA] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.25),inset_-1px_-1px_3px_rgba(255,255,255,0.25)] rounded-lg appearance-none cursor-pointer slider'
          style={{
            background: `linear-gradient(to right, #5938CC 0%, #5938CC ${((value - min) / (max - min)) * 100}%, #e5e7eb ${((value - min) / (max - min)) * 100}%, #e5e7eb 100%)`
          }}
        />

        <div className='flex justify-between text-xs text-gray-500 mt-2 px-1.5'>
          {labels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>

      {showSelectedRating && (
        <p className='text-sm font-medium text-primary'>
          {selectedRatingText}: {value}
        </p>
      )}
    </div>
  );
};

RatingSlider.propTypes = {
  value: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  label: PropTypes.string,
  className: PropTypes.string,
  showSelectedRating: PropTypes.bool,
  selectedRatingText: PropTypes.string,
};

export default RatingSlider;