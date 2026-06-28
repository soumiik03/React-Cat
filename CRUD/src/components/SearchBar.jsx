import React from 'react';

export const SearchBar = ({ value, onChange, onClear }) => {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search breeds..."
          className="search-input"
          id="search-breeds-input"
        />
        {value && (
          <button
            type="button"
            className="search-clear-button"
            onClick={onClear}
            id="search-clear-btn"
            aria-label="Clear search"
          >
            &times;
          </button>
        )}
      </div>
    </div>
  );
};
