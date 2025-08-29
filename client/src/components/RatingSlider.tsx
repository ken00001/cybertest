import React from 'react';

interface RatingSliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
  showSelectedRating?: boolean;
  selectedRatingText?: string;
}

const RatingSlider: React.FC<RatingSliderProps> = ({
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
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(Number(event.target.value));
  };

  // Generate array of numbers for labels
  const labels = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  return (
    <div className={`w-full ${className}`}>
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
          className='w-full h-2.5 bg-gradient-to-r from-[#DEDEDE] to-[#F2F2F200] bg-[#FAFAFA] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.25),inset_-1px_-1px_3px_rgba(255,255,255,0.25)] rounded-lg appearance-none cursor-pointer slider'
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

export default RatingSlider;