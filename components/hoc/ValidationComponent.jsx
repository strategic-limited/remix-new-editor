import * as React from 'react';

import Error from '../common/snackBars/Error';
import Warning from '../common/snackBars/Warning';

import * as VALIDATORS from '../../lib/validators';
import PropTypes from '../../lib/PropTypes';

const required = VALIDATORS.required();

const validationType = {
  warning: Warning,
  error: Error,
};

const ValidationComponent = (props) => {
  const { wrappedComponent: Component, checkType, setMessage, message } = props;
  const EnhancedValidation = validationType[checkType];

  const checkValue = (value, options = {}) => {
    const { type = null, isRequired = false, text } = options;
    if (isRequired) {
      const e = required(value);
      if (e) {
        setMessage(e);
        return e;
      }
    }
    if (type) {
      const e = VALIDATORS.default[type]({ value, text });
      if (e) {
        setMessage(e);
        return e;
      }
    }
  };

  return (
    <React.Fragment>
      <Component
        {...props}
        checkValue={checkValue}
        setError={(err) => {
          setMessage(err);
        }}
      />
      <EnhancedValidation {...props} message={message} handleClose={() => setMessage(null)} />
    </React.Fragment>
  );
};

ValidationComponent.propTypes = {
  wrappedComponent: PropTypes.shape({}),
  checkType: PropTypes.string,
  setMessage: PropTypes.func,
  message: PropTypes.string,
};

export default ValidationComponent;
