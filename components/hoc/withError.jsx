import * as React from 'react';

import WithValidation from './ValidationComponent';

const withError = (WrappedComponent) => (props) => {
  const [message, setMessage] = React.useState(null);

  return (
    <React.Fragment>
      <WithValidation
        {...props}
        checkType="error"
        message={message}
        setMessage={setMessage}
        wrappedComponent={WrappedComponent}
      />
    </React.Fragment>
  );
};

export default withError;
