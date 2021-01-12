import React, {useState} from 'react';
import SVGInline from 'react-svg-inline';

import logo from '../public/static/svgImages/header/logo-2.svg';
import searchIcon from '../public/static/images/search.svg';
import clearIcon from '../public/static/svgImages/close.svg';

const ListHeader = React.memo(() => {
  const [search, setSearch] = useState('');

  return (
    <div className="templates-header">
      <div className="templates-header__left">
        <SVGInline
          className="templates-header__logo"
          classSuffix=""
          svg={logo}
          cleanup={['title']}
        />
      </div>

      <div className="templates-header__right">
        <div className="templates-header__search">
          <SVGInline
            className="templates-header__search-icon"
            classSuffix=""
            svg={searchIcon}
            cleanup={['title']}
          />
          <input
            value={search}
            onChange={event => setSearch(event.target.value)}
            className="templates-header__input"
            type="text"
            placeholder="Search Templates ..."
          />
          <div>
            <SVGInline
              component="button"
              className="templates-header__search-clear"
              classSuffix=""
              svg={clearIcon}
              cleanup={['title']}
              onClick={() => setSearch('')}
            />
          </div>
        </div>
      </div>
    </div>
  );
});

export default ListHeader;
