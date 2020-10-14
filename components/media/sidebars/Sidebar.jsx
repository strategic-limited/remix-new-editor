import React, { useState } from 'react';

import PropTypes from '../../../lib/PropTypes';
import { LIBRARY_KEYS, LIBRARY_TABS, tabItems } from '../../../lib/constants/library';
import ProviderList from '../../common/library/ProviderList';
import useMediaStore from '../../hooks/useMediaStore';
import AudioControls from '../../common/library/AudioControls';

const Sidebar = React.memo(({
  activeTab,
  isLoading,
  updateSource,
  activeItem,
  settings,
  updateSettings,
}) => {
  const [activeBtn, setActiveBtn] = useState(LIBRARY_KEYS.USER);

  const {
    videoProvidersInfo,
    imageProvidersInfo,
    audioProvidersInfo,
    voiceProvidersInfo,
    defaultProvidersInfo,
  } = useMediaStore();

  const volume = React.useMemo(() => settings.volume, [settings?.volume]);

  const setVolume = React.useCallback((value) => {
    updateSettings({ type: 'SET_VOLUME', value });
  }, []);

  React.useEffect(() => updateSource(activeBtn), [activeBtn]);

  React.useEffect(() => {
    setActiveBtn(LIBRARY_KEYS.USER);
  }, [activeTab]);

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

  const provider = React.useMemo(() => (
    <ProviderList
      activeItem={activeBtn}
      title={listName}
      userContentTitle={contentName}
      disabled={isLoading}
      handleButtonClick={(element) => setActiveBtn(element)}
      list={listProviders}
      activeTab={activeTab}
    />
  ), [activeTab, activeBtn, listName, contentName, listProviders]);

  const sidebar = React.useMemo(() => {
    switch (activeTab) {
      case LIBRARY_TABS.VOICE:
      case LIBRARY_TABS.PERSONALIZED_VOICE: {
        return (
          <React.Fragment>
            {provider}
            <AudioControls
              selected={activeItem}
              volume={volume}
              setVolume={setVolume}
            />
          </React.Fragment>
        );
      }
      default: {
        return (
          <React.Fragment>
            {provider}
          </React.Fragment>
        );
      }
    }
  }, [activeTab, provider, activeItem, volume]);

  return (
    <React.Fragment>
      {sidebar}
    </React.Fragment>
  );
});

Sidebar.propTypes = {
  activeTab: PropTypes.string.isRequired,
  updateSource: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};

export default Sidebar;
