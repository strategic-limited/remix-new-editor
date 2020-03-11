import React, { useState, useEffect, Component } from 'react';
import { Col } from 'reactstrap';
import FormGroup from '@material-ui/core/FormGroup';
import FormLabel from '@material-ui/core/FormLabel';

import { BlockPicker } from 'react-color';

import PropTypes from '../../lib/PropTypes';
import FormTextField from './FormTextField';


 class FormColor extends Component {

   constructor(props) {
     super(props);
     this.state = {
       showPicker: false
     };
     this.clickShowPicker = this.clickShowPicker.bind(this);
     this.updateColor = this.updateColor.bind(this);
   }

   updateColor(res) {
     this.props.onChange(res.hex || res || '#EB5054');
   }

   clickShowPicker() {
    this.setState({showPicker:!this.state.showPicker});
   }

   render() {

     const {
       label,
       value: color,
     } = this.props;
     const { showPicker } = this.state;

     return (
       <FormGroup>
         <Col><FormLabel key="label-key" className="form-control-label">{label}</FormLabel></Col>
         <Col>
           <FormTextField
             labelClass='label-left'
             value={color || '#EB5054'}
             onChange={this.updateColor}
           />
           <div onClick={this.clickShowPicker} className={`color-element ${showPicker ? 'close-color-picker': ''}`}
                style={{ backgroundColor: color || '#EB5054' }}/>
           {showPicker && <BlockPicker className="block-picker" onChange={this.updateColor} color={color}/>}
         </Col>
       </FormGroup>
     );

   }

 }
FormColor.propTypes = {
  onChange: PropTypes.func,
  label: PropTypes.string,
  value: PropTypes.string,
};

FormColor.defaultProps = {
  onChange: () => {},
};

export default FormColor
