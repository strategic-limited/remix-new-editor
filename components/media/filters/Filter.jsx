import React, { useState } from 'react';

import PropTypes from '../../../lib/PropTypes';
import { LIBRARY_KEYS, LIBRARY_TABS, tabItems } from '../../../lib/constants/library';
import ProviderList from '../../common/library/ProviderList';
import useMediaStore from '../../hooks/useMediaStore';
import LibraryVoiceFilter from '../../common/library/LibraryVoiceFilter';

const Filter = React.memo(({ activeTab, source, isLoading, setFilter }) => {
  const filters = React.useMemo(() => {
    switch (activeTab) {
      case LIBRARY_TABS.VOICE:
      case LIBRARY_TABS.PERSONALIZED_VOICE: {
        return (
          <LibraryVoiceFilter
            source={source}
            isLoading={isLoading}
            setFilter={setFilter}
          />
        );
      }
      default: {
        return null;
      }
    }
  }, [activeTab]);

  return (
    <div>
      {isLoading ? null : filters}
    </div>
  );
});

Filter.propTypes = {
  activeTab: PropTypes.string.isRequired,
  isLoading: PropTypes.bool,
  setFilter: PropTypes.func.isRequired,
  source: PropTypes.string.isRequired,
};

export default Filter;
