import * as React from 'react';

import ValidationComponent from './ValidationComponent';

const withWarning = (WrappedComponent) => (props) => {
  const [message, setMessage] = React.useState(null);

  return (
    <React.Fragment>
      <ValidationComponent
        {...props}
        checkType="warning"
        message={message}
        setMessage={setMessage}
        wrappedComponent={WrappedComponent}
        autoHideDuration={6000}
        autoClose
        contentClassName="txt-warning"
        className="warning-cross"
      />
    </React.Fragment>
  );
};

export default withWarning;
