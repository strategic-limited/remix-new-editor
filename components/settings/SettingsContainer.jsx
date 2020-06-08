import React, { useMemo, useCallback } from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../lib/PropTypes';
import useProjectStore from '../hooks/useProjectStore';
import { SETTINGS_COMPONENTS } from '../../lib/constants/settings';
import useUserStore from '../hooks/useUserStore';

const SettingsContainer = observer(({ tab, handleClose, element }) => {
  const { activeElementId, findAndUpdate, form, findElement } = useProjectStore();
  const { isfeatureEnabled, currentUser } = useUserStore();
  const { type } = element;

  const SettingsComponent = useMemo(
    () => SETTINGS_COMPONENTS[type],
    [type],
  );

  const updateElement = useCallback((newOptions) => {
    findAndUpdate(activeElementId, newOptions);
  }, [activeElementId, findAndUpdate]);

  const fields = useMemo(
    () => {
      const result = {};
      if (form) {
        Object.keys(form).forEach(fieldName => {
          const field = form[fieldName];
          if (
            field && (
              !field.group || (
                field.group && field.group.toLowerCase() === tab.toLowerCase()
              )
            )
          ) {
            result[fieldName] = field;
          }
        });
      }
      return result;
    },
    [tab, form]);

  return (
    <SettingsComponent
      isfeatureEnabled={isfeatureEnabled}
      currentUser={currentUser}
      tab={tab}
      fields={fields}
      element={element}
      update={updateElement}
      handleClose={handleClose}
      find={findElement}
    />
  );
});

SettingsContainer.propTypes = {
  tab: PropTypes.string.isRequired,
  handleClose: PropTypes.func,
};

export default SettingsContainer;
