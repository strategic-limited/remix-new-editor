import * as React from 'react';

import Warning from '../common/snackBars/Warning';

import * as VALIDATORS from '../../lib/validators';

const withWarning = (WrappedComponent) => (props) => {
  const [error, setError] = React.useState(null);

  const checkValue = (value, options = {}) => {
    const { type = null, message } = options;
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
      <Warning
        contentClassName="txt-mask-warning"
        className="warning-cross"
        message={error}
        handleClose={() => setError(null)}
        {...props}
        autoHideDuration={6000}
        autoClose
      />
    </React.Fragment>
  );
};

export default withWarning;
