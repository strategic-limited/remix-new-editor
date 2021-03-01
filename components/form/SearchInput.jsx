import React, { useState } from 'react';
import SearchIcon from '@material-ui/icons/Search';
import PropTypes from '../../lib/PropTypes';

const SearchInput = ({ onSearch }) => {
  const [q, setQ] = useState('');

  const onSearchElement = ({ target }) => {
    const { value } = target;
    setQ(value);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch(q);
    }
  };

  return (
    <>
      <input
        className="library__search white-text-input"
        type="text"
        value={q}
        onChange={onSearchElement}
        onKeyDown={handleSearchKeyDown}
        placeholder="search ..."
      />
      <div className="library__search-icon-box">
        <SearchIcon onClick={() => onSearch(q)} />
      </div>
    </>
  );
};

SearchInput.propTypes = {
  onSearch: PropTypes.func.isRequired,
};

export default SearchInput;
