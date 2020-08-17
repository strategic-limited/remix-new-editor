import React from 'react';
import TextField from '@material-ui/core/TextField';
import classnames from 'classnames';

import PropTypes from '../../../../lib/PropTypes';
import FormRadioButton from '../../../form/FormRadioButton';
import FormCheckboxField from '../../../form/FormCheckboxField';

// todo move it
const Is360 = React.memo(({ value, onChange }) => {
  console.info('render1');
  return (
    <FormCheckboxField label="360 video" onChange={onChange} value={value} />
  );
});

Is360.propTypes = {
  onChange: PropTypes.func,
  label: PropTypes.string,
  text: PropTypes.bool,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
  textClassName: PropTypes.string,
  placeholder: PropTypes.string,
  rows: PropTypes.number,
  variant: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  inputRef: PropTypes.shape({}),
};
Is360.defaultProps = {
  label: '',
  rows: 3,
  variant: 'outlined',
};
export default Is360;
