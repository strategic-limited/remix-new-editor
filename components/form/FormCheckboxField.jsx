import React from 'react';
import {Input} from 'reactstrap';

import PropTypes from '../../lib/PropTypes';

const FormCheckboxField = (props) => {
  const { onChange, value, disabled, label, labelClass } = props;

  const onClick = () => {
    onChange(!value);
  };

  return (
    <div className='checkbox-element'>
      <Input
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
      <div className={labelClass}
           onClick={onClick}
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
  onChange: () => {
  },
};

export default FormCheckboxField;
