import React, { useState, useEffect, useRef, forwardRef } from 'react';

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  school_id?: number;
  degree_id?: number;
  class_year?: string;
  same_school?: string;
  same_name?: string;
  critical_thinking_skill?: number;
  professional_skill?: number;
  team_skill?: number;
  motivation_skill?: number;
  leadership_skill?: number;
  company_person?: number;
  want_this_student?: number;
  check_minority_group?: number;
}

interface AutoCompleteTextFieldProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSelect?: (student: Student) => void;
  suggestions: Student[];
  isLoading?: boolean;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  name?: string;
  id?: string;
  maxLength?: number;
  minLength?: number;
  autoComplete?: string;
  autoFocus?: boolean;
  readOnly?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyUp?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyPress?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  fieldType?: 'firstname' | 'lastname';
}

const AutoCompleteTextField = forwardRef<HTMLInputElement, AutoCompleteTextFieldProps>(
  (
    {
      label,
      placeholder,
      value = "",
      onChange,
      onSelect,
      suggestions,
      isLoading = false,
      error,
      disabled = false,
      required = false,
      className = "",
      name,
      id,
      maxLength,
      minLength,
      autoComplete,
      autoFocus = false,
      readOnly = false,
      onFocus,
      onBlur,
      onKeyDown,
      onKeyUp,
      onKeyPress,
      fieldType,
      ...props
    },
    ref
  ) => {
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [inputValue, setInputValue] = useState(value);
    const suggestionsRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
      setInputValue(value);
    }, [value]);

    // Update showSuggestions when suggestions prop changes
    useEffect(() => {
      if (inputValue.length > 0 && suggestions.length > 0) {
        setShowSuggestions(true);
      } else if (suggestions.length === 0) {
        setShowSuggestions(false);
      }
    }, [suggestions, inputValue]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
          setShowSuggestions(false);
          setHighlightedIndex(-1);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    // Auto-highlight first suggestion when suggestions change
    useEffect(() => {
      if (showSuggestions && suggestions.length > 0 && highlightedIndex === -1) {
        setHighlightedIndex(0);
      }
    }, [suggestions, showSuggestions, highlightedIndex]);

    // Function to validate name input (only letters, spaces, hyphens, and apostrophes)
    const validateNameInput = (value: string): string => {
      // Remove emojis, symbols, and special characters, keeping only letters, spaces, hyphens, and apostrophes
      // Using a more compatible regex that works with older JavaScript targets
      let cleaned = value.replace(/[^a-zA-Z\s\-']/g, '');
      
      // Limit to reasonable name length (30 characters max)
      if (cleaned.length > 30) {
        cleaned = cleaned.substring(0, 30);
      }
      
      return cleaned;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value;
      const newValue = validateNameInput(rawValue);
      
      // Only update if the value actually changed (to prevent cursor jumping)
      if (newValue !== rawValue) {
        e.target.value = newValue;
      }
      
      setInputValue(newValue);
      const shouldShowSuggestions = newValue.length > 0 && suggestions.length > 0;
      setShowSuggestions(shouldShowSuggestions);
      
      // Auto-highlight first suggestion when showing suggestions
      if (shouldShowSuggestions) {
        setHighlightedIndex(0);
      } else {
        setHighlightedIndex(-1);
      }
      
      if (onChange) {
        onChange(newValue);
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (!showSuggestions) {
        if (onKeyDown) onKeyDown(e);
        return;
      }

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setHighlightedIndex(prev => 
            prev < suggestions.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setHighlightedIndex(prev => prev > 0 ? prev - 1 : -1);
          break;
        case 'Enter':
          e.preventDefault();
          if (highlightedIndex >= 0 && suggestions[highlightedIndex]) {
            handleSuggestionClick(suggestions[highlightedIndex]);
          }
          break;
        case 'Escape':
          setShowSuggestions(false);
          setHighlightedIndex(-1);
          break;
        default:
          if (onKeyDown) onKeyDown(e);
      }
    };

    const handleSuggestionClick = (student: Student) => {
      let displayValue: string;
      
      // Set the appropriate value based on field type
      if (fieldType === 'firstname') {
        displayValue = student.first_name;
      } else if (fieldType === 'lastname') {
        displayValue = student.last_name;
      } else {
        // Default behavior for backward compatibility
        displayValue = `${student.first_name} ${student.last_name}`;
      }
      
      setInputValue(displayValue);
      setShowSuggestions(false);
      setHighlightedIndex(-1);
      
      // Call onChange first with the correct field-specific value
      if (onChange) {
        onChange(displayValue);
      }
      
      // Then call onSelect with the full student object
      if (onSelect) {
        onSelect(student);
      }
    };

    const handleFocus = () => {
      if (inputValue.length > 0 && suggestions.length > 0) {
        setShowSuggestions(true);
      }
      if (onFocus) onFocus();
    };

    const handleBlur = () => {
      // Delay hiding suggestions to allow for clicks
      setTimeout(() => {
        setShowSuggestions(false);
        setHighlightedIndex(-1);
      }, 200);
      if (onBlur) onBlur();
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedText = e.clipboardData.getData('text');
      
      // If pasted text is extremely long, truncate it before validation
      let textToProcess = pastedText;
      if (pastedText.length > 100) {
        textToProcess = pastedText.substring(0, 100);
      }
      
      const validatedText = validateNameInput(textToProcess);
      
      if (validatedText) {
        const newValue = inputValue + validatedText;
        setInputValue(newValue);
        
        const shouldShowSuggestions = newValue.length > 0 && suggestions.length > 0;
        setShowSuggestions(shouldShowSuggestions);
        
        if (shouldShowSuggestions) {
          setHighlightedIndex(0);
        } else {
          setHighlightedIndex(-1);
        }
        
        if (onChange) {
          onChange(newValue);
        }
      }
    };

    const inputId = id || name || `autocomplete-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className={`w-full relative ${className}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium mb-1 ml-1.5"
          >
            {label}
            {required && <span className="text-danger ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          <input
            ref={inputRef}
            id={inputId}
            name={name}
            type="text"
            value={inputValue}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onPaste={handlePaste}
            onKeyUp={onKeyUp}
            onKeyPress={onKeyPress}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            maxLength={maxLength || 30}
            minLength={minLength}
            autoComplete={autoComplete}
            autoFocus={autoFocus}
            readOnly={readOnly}
            className={`
              w-full px-4 py-3 rounded-full
              bg-gradient-to-r from-[#DEDEDE] to-[#F2F2F200] bg-[#FAFAFA] border-0
              shadow-[inset_2px_2px_4px_rgba(0,0,0,0.25),inset_-2px_-2px_4px_rgba(255,255,255,0.9)]
              placeholder:text-gray
              focus:outline-none focus:ring-2 focus:ring-primary
              disabled:opacity-50 disabled:cursor-not-allowed
              read-only:bg-[#F2F2F2]
              transition-all duration-200 ease-in-out
              min-w-0
              ${error ? 'ring-2 ring-danger' : ''}
            `}
            {...props}
          />

          {/* Suggestions Dropdown */}
          {showSuggestions && (
            <div
              ref={suggestionsRef}
              className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
            >
              {isLoading ? (
                <div className="px-4 py-2 text-gray-500 text-sm">
                  Loading suggestions...
                </div>
              ) : suggestions.length > 0 ? (
                suggestions.map((student, index) => {
                  const fullName = `${student.first_name} ${student.last_name}`;
                  const isHighlighted = index === highlightedIndex;
                  
                  return (
                    <div
                      key={student.id}
                      className={`
                        px-4 py-2 cursor-pointer text-sm
                        ${isHighlighted 
                          ? 'bg-primary text-white' 
                          : 'hover:bg-gray-100 text-gray-800'
                        }
                        transition-colors duration-150
                      `}
                      onClick={() => handleSuggestionClick(student)}
                    >
                      <div className="font-medium">{fullName}</div>
                      <div className={`text-xs ${isHighlighted ? 'text-gray-200' : 'text-gray-500'}`}>
                        Previously rated student
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="px-4 py-2 text-gray-500 text-sm">
                  No previous students found
                </div>
              )}
            </div>
          )}
        </div>

        {error && (
          <p className="mt-1 ml-1.5 text-sm text-danger">
            {error}
          </p>
        )}
        
        {/* Character count indicator */}
        {inputValue.length > 20 && (
          <p className="mt-1 ml-1.5 text-xs text-gray-500">
            {inputValue.length}/30 characters
          </p>
        )}
      </div>
    );
  }
);

AutoCompleteTextField.displayName = 'AutoCompleteTextField';

export default AutoCompleteTextField;
