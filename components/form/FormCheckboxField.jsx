import React from 'react';
import TextField from '@material-ui/core/TextField';

import PropTypes from '../../lib/PropTypes';

const FormCheckboxField = (props) => {
  const { onChange, value, disabled, label, floatClassName } = props;

  const onClick = () => {
    onChange(!value);
  };

  return (
    <div className={`checkbox-element ${floatClassName}`}>
      <TextField
        type="checkbox"
        disabled={disabled}
        checked={value}
        onChange={onClick}
      />
      <span
        onClick={onClick}
        role="button"
        onKeyDown={onClick}
        className={`checkmark ${value ? 'checked' : 'unchecked'}`}
      />
      <div onClick={onClick}
           role="button"
           tabIndex="0"
           onKeyDown={onClick}
      >
        {label}
      </div>
    </div>
  );
};

FormCheckboxField.propTypes = {
  onChange: PropTypes.func,
  value: PropTypes.bool,
  disabled: PropTypes.bool,
  label: PropTypes.string,
};

FormCheckboxField.defaultProps = {
  disabled: false,
  onChange: () => {},
};

export default FormCheckboxField;
