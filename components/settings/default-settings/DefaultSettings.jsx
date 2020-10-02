import * as React from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import PropTypes from '../../../lib/PropTypes';
import { BASIC } from '../../../lib/constants/popcorn';
import { TABS_BY_ELEMENT_TYPE } from '../../../lib/constants/settings';

const DefaultSettings = observer(({ tab = BASIC, element, update, fields }) => {
  const Tab = TABS_BY_ELEMENT_TYPE[element.type][tab];

  const handleChange = (value, options) => {
    let newOptions = { ...value };
    if (options) {
      newOptions = { ...newOptions, ...options };
    }
    update(newOptions);
  };

  return (
    <div className={classnames(element && element.type ? element.type : null, 'json-animation-form')}>
      <Tab
        options={element.popcornOptions}
        element={element}
        onChange={(field, options) => handleChange(field, options)}
        fields={fields}
      />
    </div>
  );
});

DefaultSettings.propTypes = {
  element: PropTypes.shape({
    id: PropTypes.string,
    type: PropTypes.string.isRequired,
    popcornOptions: PropTypes.shape({
      url: PropTypes.string,
    }),
  }),
  tab: PropTypes.string.isRequired,
  update: PropTypes.func.isRequired,
  fields: PropTypes.shape({}),
};

export default DefaultSettings;
