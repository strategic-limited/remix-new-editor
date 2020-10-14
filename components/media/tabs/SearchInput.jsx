import React, { Fragment, useRef, useState } from 'react';
import PropTypes from '../../../lib/PropTypes';

const SearchInput = ({ label, subLabel, updateQuery }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef();

  const handleSearch = React.useCallback((e) => {
    if (e.key === 'Enter') {
      updateQuery(query);
    }
  }, [query]);

  const handleSetFocus = React.useCallback(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputRef]);

  return (
    <Fragment>
      <input
        className="library__search"
        type="text"
        value={query}
        ref={inputRef}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={handleSearch}
      />
      {!query && (
        <button
          className="library__placeholder"
          onClick={handleSetFocus}
        >
          <div>
            {label}
            <span>{subLabel}</span>
          </div>
        </button>
      )}
    </Fragment>
  );
};

SearchInput.propTypes = {
  label: PropTypes.string,
  subLabel: PropTypes.string,
  defaultValue: PropTypes.string,
  updateQuery: PropTypes.func.isRequired,
};

export default SearchInput;
