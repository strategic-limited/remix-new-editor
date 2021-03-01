import React from 'react';
import SearchIcon from '@material-ui/icons/Search';
import PropTypes from '../../lib/PropTypes';

const SearchInput = ({ query, onChange, onKeyDown, onSearch }) => (
  <>
    <input
      className="library__search white-text-input"
      type="text"
      value={query}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder="search ..."
    />
    <div className="library__search-icon-box">
      <SearchIcon onClick={onSearch} />
    </div>
  </>
);

SearchInput.propTypes = {
  query: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onKeyDown: PropTypes.func.isRequired,
  onSearch: PropTypes.func.isRequired,
};

export default SearchInput;
