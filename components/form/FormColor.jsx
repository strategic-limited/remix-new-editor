import React, { useState, useEffect } from 'react';
import { Col, Label, FormGroup } from 'reactstrap';

import PropTypes from '../../lib/PropTypes';
import FormTextField from "./FormTextField";


export default function FormColor(props) {
  const {
    label,
    onChange,
    value: color,
  } = props;


  const updateColor = (res) => {
    onChange(res || '#EB5054');
  };
  return (
    <FormGroup>
      <Col><Label key="label-key" className="form-control-label">{label}</Label></Col>
      <Col>
        <FormTextField
          labelClass='label-left'
          value={color  || '#EB5054'}
          onChange={updateColor}
        />
        <div className='color-element' style={{backgroundColor:color || '#EB5054'}} />
      </Col>
    </FormGroup>
  );
}

FormColor.propTypes = {
  onChange: PropTypes.func,
  label: PropTypes.string,
  value: PropTypes.string,
};

FormColor.defaultProps = {
  onChange: () => {},
};
