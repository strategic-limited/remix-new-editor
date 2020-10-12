import React, { useState } from 'react';

import PropTypes from '../../../lib/PropTypes';
import { LIBRARY_KEYS, LIBRARY_TABS, tabItems } from '../../../lib/constants/library';
import ProviderList from '../../common/library/ProviderList';
import useMediaStore from '../../hooks/useMediaStore';

const Sidebar = React.memo(({ activeTab, isLoading, updateSource }) => {
  const [activeBtn, setActiveBtn] = useState(LIBRARY_KEYS.USER);

  const {
    videoProvidersInfo,
    imageProvidersInfo,
    audioProvidersInfo,
    voiceProvidersInfo,
    defaultProvidersInfo,
  } = useMediaStore();

  React.useEffect(() => updateSource(activeBtn), [activeBtn]);

  React.useEffect(() => {
    if (!listProviders[activeBtn]) {
      setActiveBtn(LIBRARY_KEYS.USER);
    }
  }, [listProviders, activeTab]);

  const listName = React.useMemo(() => (Object.keys(tabItems).length ? tabItems[activeTab].find : ''), [activeTab]);
  const contentName = React.useMemo(() => (tabItems[activeTab].label), [activeTab]);
  const listProviders = React.useMemo(() => {
    switch (activeTab) {
      case LIBRARY_TABS.IMAGE: {
        return imageProvidersInfo;
      }
      case LIBRARY_TABS.VIDEO: {
        return videoProvidersInfo;
      }
      case LIBRARY_TABS.AUDIO: {
        return audioProvidersInfo;
      }
      case LIBRARY_TABS.VOICE: {
        return voiceProvidersInfo;
      }
      default: {
        return defaultProvidersInfo;
      }
    }
  }, [activeTab, activeBtn]);

  return (
    <div>
      <ProviderList
        activeItem={activeBtn}
        title={listName}
        userContentTitle={contentName}
        disabled={isLoading}
        handleButtonClick={(element) => setActiveBtn(element)}
        list={listProviders}
        activeTab={activeTab}
      />
    </div>
  );
});

Sidebar.propTypes = {
  activeTab: PropTypes.string.isRequired,
  updateSource: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default Sidebar;
