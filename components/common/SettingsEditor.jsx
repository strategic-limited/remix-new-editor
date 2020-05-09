import React from 'react';
import { observer } from 'mobx-react';

import SettingsHeader from '../settings/SettingsHeader';
import SettingsContainer from '../settings/SettingsContainer';

import useUIStore from '../hooks/useUIStore';
import useProjectStore from '../hooks/useProjectStore';

import { DEFAULT_TABS, CUSTOM_TABS } from '../../lib/constants/settings';

const SettingsEditor = observer(() => {
  let currentElement;
  const [activeTab, setTab] = React.useState(0);

  const { element, retarget, activeElementId } = useProjectStore();
  const { closeSecondaryWindow } = useUIStore();
  console.log(activeElementId);

  if (!element && !retarget) {
    return null;
  }

  if (retarget) {
    if (retarget.id !== activeElementId) {
      currentElement = element;
    } else {
      currentElement = retarget;
    }
  } else {
    currentElement = element;
  }

  const { type } = currentElement;

  let tabs = React.useMemo(
    () => CUSTOM_TABS[currentElement.type] || DEFAULT_TABS,
    [type],
  );
  tabs = tabs.filter(tab => !tab.disabled);

  React.useEffect(() => {
    setTab(0);
  }, [type]);

  return (
    <div className="base-editor">
      <SettingsHeader tabs={tabs} setTab={setTab} activeTab={activeTab} />
      <div className="base-editor-elements">
        {tabs[activeTab] && (
          <SettingsContainer
            tab={tabs[activeTab].label}
            handleClose={() => closeSecondaryWindow()}
            element={currentElement}
          />
        )}
      </div>
    </div>
  );
});

export default SettingsEditor;
