import React, { useState } from 'react';
import FormGroup from '@material-ui/core/FormGroup';
import FormLabel from '@material-ui/core/FormLabel';
import Box from '@material-ui/core/Box';
import Modal from '@material-ui/core/Modal';
import { ChromePicker } from 'react-color';
import classnames from 'classnames';

import PropTypes from '../../lib/PropTypes';
import FormTextField from './FormTextField';

// TODO: wrap ChromePicker with withModal
const FormColor = ({ label, onChange, value: color }) => {
  const [showPicker, togglePicker] = useState(false);

  const colorPrimary = 'rgb(235, 80, 84, 1)';

  const updateColor = (res) => {
    onChange(res.rgb || res || colorPrimary);
  };
  const pickerClick = () => {
    togglePicker(!showPicker);
  };
  const parseRgba = (rgba) => {
    const rgbaRegexp = new RegExp(/\((\s*?.*?)*?\)/, 'i');
    if (!rgba) {
      return { r: 0, g: 0, b: 0, a: 1 };
    }
    rgba = rgba.replace(/\s/g, '');
    if (!rgbaRegexp.test(rgba)) {
      return rgba;
    }
    const components = rgba.split('(')[1].split(')')[0].split(',');
    return {
      r: +components[0],
      g: +components[1],
      b: +components[2],
      a: +components[3],
    };
  };
  return (
    <FormGroup>
      <Box>
        <FormLabel key="label-key" className="form-control-label">{label}</FormLabel>
      </Box>
      <Box tabIndex={-1}>
        <FormTextField
          labelClass="label-left"
          value={color || colorPrimary}
          onChange={updateColor}
        />
        <button
          onClick={pickerClick}
          className={classnames('color-element', { 'close-color-picker': showPicker })}
          style={{ backgroundColor: color || colorPrimary }}
        />
        <Modal
          disableAutoFocus
          open={showPicker}
          onClose={pickerClick}
          aria-labelledby="simple-modal-title"
          aria-describedby="simple-modal-description"
        >
          <ChromePicker
            onChangeComplete={newColor => updateColor(
              `rgb(${newColor.rgb.r}, ${newColor.rgb.g}, ${newColor.rgb.b}, ${newColor.rgb.a})`,
            )}
            color={parseRgba(color)}
          />
        </Modal>
      </Box>
    </FormGroup>
  );
};
FormColor.propTypes = {
  onChange: PropTypes.func,
  label: PropTypes.string,
  value: PropTypes.string,
};

FormColor.defaultProps = {
  onChange: () => {},
};

export default FormColor;
