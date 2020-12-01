import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Slider from '@material-ui/core/Slider';
import classnames from 'classnames';
import { observer } from 'mobx-react';

import PropTypes from '../../lib/PropTypes';
import useUIStore from '../hooks/useUIStore';

import LineSlider from '../common/timeline/LineSlider';

const FormSlider = observer((props) => {
  const {
    value,
    onChange,
    sliderWidth,
    minValue,
    maxValue,
    containerClassName,
    sliderClassName,
    disabled,
    startDate,
    endDate,
    startDateWithZoom,
    endDateWithZoom,
  } = props;

  const { isTimelineOpen } = useUIStore();

  const useStyles = makeStyles({
    root: {
      width: sliderWidth,
    },
  });
  const classes = useStyles(sliderWidth);

  const handleSliderChange = (event, newValue) => {
    if (newValue !== value) {
      onChange(newValue);
    }
  };

  return (
    <div className={classnames(classes.root, containerClassName, 'slider-element', { 'slider-element-hidden': !isTimelineOpen })}>
      <Slider
        className={classnames(sliderClassName)}
        value={value}
        onChange={handleSliderChange}
        aria-labelledby="input-slider"
        max={maxValue}
        min={minValue}
        disabled={disabled}
      />
      <div className={classnames('line-slider', { 'line-slider-hidden': !isTimelineOpen })}>
        <LineSlider
          startDate={startDate}
          endDate={endDate}
          startDateWithZoom={startDateWithZoom}
          endDateWithZoom={endDateWithZoom}
        />
      </div>
    </div>
  );
});

FormSlider.propTypes = {
  value: PropTypes.number,
  onChange: PropTypes.func.isRequired,
  sliderWidth: PropTypes.number,
  minValue: PropTypes.number,
  maxValue: PropTypes.number,
  containerClassName: PropTypes.string,
  sliderClassName: PropTypes.string,
  disabled: PropTypes.bool,
};

FormSlider.defaultProps = {
  maxValue: 100,
  minValue: 0,
  value: 0,
  disabled: false,
};

export default FormSlider;
