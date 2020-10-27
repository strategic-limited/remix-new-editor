import React, { Fragment, useState } from 'react';

import * as VALIDATORS from '../../lib/validators';
import { URL_RULE } from '../../lib/constants/regExps';
import { TYPES } from '../../lib/constants/validator';
import { ENTER_KEY } from '../../lib/constants/keyCodes';

import { showError } from '../../lib/services/alertService';

const UrlVideoModal = () => {
  const [currentValue, setCurrentValue] = useState('');

  const onEnter = (url) => {
    if (url && !URL_RULE.test(url)) {
      url = `${window.location.protocol}//${url}`;
    }
    const err = VALIDATORS.default[TYPES.URL]({ value: url });
    if (!err) {
      // return onSelect({ url });
    } else {
      showError(err);
    }
  };

  const onChange = ({ target: { value: v } }) => {
    setCurrentValue(v);
  };

  const onKeyPress = (e) => {
    if (e.which === ENTER_KEY) {
      e.preventDefault();
      onEnter(currentValue);
    }
  };

  return (
    <Fragment>
      <p className="url-video-modal__title">Add Your URL Link...</p>
      <input
        type="text"
        value={currentValue}
        onKeyPress={onKeyPress}
        onChange={onChange}
      />
    </Fragment>
  );
};

export default UrlVideoModal;
