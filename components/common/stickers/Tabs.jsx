import React from 'react';

import PropTypes from '../../../lib/PropTypes';

import { STICKERS_TABS } from '../../../lib/constants/stickers';

const Tabs = ({ onClick }) => {
  console.log(STICKERS_TABS);
  return (
    <div className="stickers-tabs">
      {Object.keys(STICKERS_TABS).forEach(item => {
        return (
          <button
            className="stickers-tab"
            onClick={onClick}
          >
            {STICKERS_TABS[item]}
          </button>
        )
      })}
    </div>
  );
};

Tabs.propTypes = {
  onClick: PropTypes.func.isRequired,
};

export default Tabs;
