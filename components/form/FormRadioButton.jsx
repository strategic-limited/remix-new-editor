import React from 'react';
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../lib/PropTypes';

const FormRadioButton = (props) => {
  const { items, groupName, onChange, value } = props;

  const handleChange = event => {
    onChange(event.target.value);
  };
  function RadioIcon(redioProps) {
    const { icon } = redioProps;
    return (
      <SVGInline
        className="radio-button-icon"
        svg={icon}
        cleanup={['title']}
      />
    );
  }

  function StyledRadio(styledRadioProps) {
    const { icon, position } = styledRadioProps;
    return (
      <Radio
        disableRipple
        checkedIcon={<RadioIcon icon={icon} />}
        icon={<RadioIcon icon={icon} />}
        position={position}
      />
    );
  }
  return (
    <FormControl component="fieldset">
      <RadioGroup
        name={groupName}
        value={value}
        onChange={handleChange}
        row
      >
        {items.map((item) => (
          <FormControlLabel
            key={item.label}
            value={item.label}
            control={<StyledRadio icon={item.icon} />}
            label={item.label}
            labelPlacement={item.position}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
};

FormRadioButton.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string,
    position: PropTypes.string,
    icon: PropTypes.string,
  })).isRequired,
  groupName: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  value: PropTypes.string,
};

FormRadioButton.defaultProps = {
  groupName: 'default',
};

export default FormRadioButton;
