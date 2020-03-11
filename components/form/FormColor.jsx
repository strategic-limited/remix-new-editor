import React, { useState, useEffect, Component } from 'react';
import { Col } from 'reactstrap';
import FormGroup from '@material-ui/core/FormGroup';
import FormLabel from '@material-ui/core/FormLabel';

import { BlockPicker } from 'react-color';

import PropTypes from '../../lib/PropTypes';
import FormTextField from './FormTextField';


 export default function FormColor (props){

     const {
       label,
       onChange,
       value: color,
     } = props;

   const updateColor = (res) => {
     onChange(res.hex || res || '#EB5054');
   };

   const [showPicker, togglePicker] = useState(false);
     return (
       <FormGroup>
         <Col><FormLabel key="label-key" className="form-control-label">{label}</FormLabel></Col>
         <Col>
           <FormTextField
             labelClass='label-left'
             value={color || '#EB5054'}
             onChange={updateColor}
           />
           <div onClick={()=>togglePicker(!showPicker)} className={`color-element ${showPicker ? 'close-color-picker': ''}`}
                style={{ backgroundColor: color || '#EB5054' }}/>
           {showPicker && <BlockPicker className="block-picker" onChange={updateColor} color={color}/>}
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
