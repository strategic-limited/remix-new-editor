import React, { useMemo, useCallback } from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../lib/PropTypes';
import useProjectStore from '../hooks/useProjectStore';
import { SETTINGS_COMPONENTS } from '../../lib/constants/settings';

import textMaskBasic from './text-mask/tabs/Basic';
import textMaskAdvanced from './text-mask/tabs/Advanced';
import { ADVANCED, BASIC, POPCORN_ELEMENT_TYPES } from '../../lib/constants/popcorn';

const SettingsContainer = observer(({ tab, handleClose, element }) => {
  const { activeElementId, findAndUpdate, form, findElement } = useProjectStore();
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

  const tabs = useMemo(() => {
    switch (element.type) {
      case POPCORN_ELEMENT_TYPES.TEXT_MASK:
        return {
          [BASIC]: textMaskBasic,
          [ADVANCED]: textMaskAdvanced,
        };
      default: return {}
    }
  }, [element]);

  return (
    <SettingsComponent
      tab={tab}
      tabs={tabs}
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
