import * as React from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

const withValidation = (WrappedComponent) => (props) => {
  const [errors, setErrors] = React.useState({});

  const checkValue = (value, options) => {
  };

  return (
    <React.Fragment>
      <WrappedComponent {...props} checkValue={checkValue} />
      <span> error </span>
    </React.Fragment>
  );
};

export default withValidation;
