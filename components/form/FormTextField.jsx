import React from 'react';
import FormGroup from '@material-ui/core/FormGroup';
import InputLabel from '@material-ui/core/InputLabel';
import TextField from '@material-ui/core/TextField';
import classnames from 'classnames';
import MaskedFormControl from 'react-bootstrap-maskedinput';

import PropTypes from '../../lib/PropTypes';

export default function FormTextField(props) {
  const {
    type,
    mask,
    label,
    onChange,
    onEnter,
    disabled,
    inputClassName,
    labelClassName,
    className,
    placeholder,
    value,
  } = props;

  const conditionalProps = {};

  if (onEnter) {
    conditionalProps.onKeyPress = ({ which, target: { value: v } }) => {
      if (which === 13) {
        onEnter(v);
      }
    };
  }

  const onEdit = ({ target: { value: v } }) => {
    onChange(v);
  };

  const renderLabel = (classNames) => (
    <InputLabel key="label-key" className={classnames('form-control-label', classNames)}>{label}</InputLabel>);

  const renderInputField = (classNames) => (mask
      ? (
        <MaskedFormControl
          mask={mask}
          key="masked-input-key"
          id={label}
          value={value}
          className={classnames(classNames)}
          placeholder={placeholder}
          onChange={onEdit}
          type={type}
          disabled={disabled}
          {...conditionalProps}
        />
      )
      : (
        <TextField
          key="input-key"
          id={label}
          className={classnames(inputClassName,
            type === 'input' && 'text-input'
          )}
          value={value || ''}
          placeholder={placeholder}
          onChange={onEdit}
          type={type}
          disabled={disabled}
          {...conditionalProps}
        />
      )
  );

  return (
    <FormGroup
      className={classnames(className)}
    >
      { [renderLabel(labelClassName), renderInputField(inputClassName)]}
    </FormGroup>
  );
}

FormTextField.propTypes = {
  onChange: PropTypes.func,
  mask: PropTypes.string,
  label: PropTypes.string,
  onEnter: PropTypes.func,
  disabled: PropTypes.bool,
  inputType: PropTypes.string,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
  labelClassName: PropTypes.string,
  inline: PropTypes.bool,
  placeholder: PropTypes.string,
  type: PropTypes.oneOf(['input', 'textarea', 'select']),
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.shape({})]),
};

FormTextField.defaultProps = {
  label: '',
  type: 'input',
  disabled: false,
  onChange: () => {},
  inputType: 'text',
  inline: true,
};
