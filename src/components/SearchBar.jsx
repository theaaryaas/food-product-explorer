import { useRef } from 'react';

const SearchBar = ({ value, onChange, placeholder, onSearch }) => {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Get current value directly from the input element (always current)
    const currentValue = inputRef.current?.value || value || '';
    
    // Update state to ensure it's in sync
    onChange(currentValue);
    
    // Call search handler with the current value
    if (onSearch && typeof onSearch === 'function') {
      onSearch(currentValue);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative flex gap-2">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              // Keep ref in sync
              if (inputRef.current) {
                inputRef.current.value = e.target.value;
              }
            }}
            placeholder={placeholder}
            className="input-field pl-11 pr-10"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {value && (
            <button
              type="button"
              onClick={() => {
                onChange('');
                if (inputRef.current) {
                  inputRef.current.value = '';
                }
                if (onSearch && typeof onSearch === 'function') {
                  onSearch('');
                }
              }}
              className="absolute inset-y-0 right-0 pr-3 flex items-center hover:opacity-70 transition-opacity"
            >
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
        <button
          type="submit"
          className="btn btn-primary px-6 whitespace-nowrap"
        >
          Search
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
