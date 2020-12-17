import * as React from 'react';

import Error from '../common/snackBars/Error';
import Warning from '../common/snackBars/Warning';

import * as VALIDATORS from '../../lib/validators';
import { POPCORN_ELEMENT_TYPES } from '../../lib/constants/popcorn';

const required = VALIDATORS.required();

const snackComponent = {
  [POPCORN_ELEMENT_TYPES.TEXT_MASK]: Warning,
};

const withValidation = (WrappedComponent) => (props) => {
  const [error, setError] = React.useState(null);
  const elementType = props?.element?.type;
  const ToggleComponent = snackComponent[elementType];

  const checkValue = (value, options = {}) => {
    const { type = null, isRequired = false, message } = options;
    if (isRequired) {
      const e = required(value);
      if (e) {
        setError(e);
        return e;
      }
    }
    if (type) {
      const e = VALIDATORS.default[type]({ value, message });
      if (e) {
        setError(e);
        return e;
      }
    }
  };

  return (
    <React.Fragment>
      <WrappedComponent
        {...props}
        checkValue={checkValue}
        setError={(err) => {
          setError(err);
        }}
      />
      {ToggleComponent
        ? (
          <ToggleComponent
            {...props}
            message={error}
            autoHideDuration={6000}
            handleClose={() => setError(null)}
            autoClose
            hideCross
          />
        )
        : <Error {...props} message={error} handleClose={() => setError(null)} />}
    </React.Fragment>
  );
};

export default withValidation;
