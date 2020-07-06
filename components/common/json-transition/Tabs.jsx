import React from 'react';
import classnames from 'classnames';

import PropTypes from '../../../lib/PropTypes';
import { JSON_TRANSITION_TABS } from '../../../lib/constants/jsonTransition';

const Tabs = ({ setActiveTab, activeTab }) => (
  <div className="json-transition__tabs">
    {
      JSON_TRANSITION_TABS && Object.keys(JSON_TRANSITION_TABS).map(item => (
        <button
          type="button"
          className={classnames(
            'json-transition__tab',
            {
              'json-transition__tab-active': activeTab === item,
            })}
          onClick={() => setActiveTab(item)}
          key={item}
        >
          {item}
        </button>
      ))
    }
  </div>
);

Tabs.propTypes = {
  setActiveTab: PropTypes.func.isRequired,
  activeTab: PropTypes.string.isRequired,
};

export default Tabs;
