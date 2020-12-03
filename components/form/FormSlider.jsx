import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Slider from '@material-ui/core/Slider';
import classnames from 'classnames';
import { observer } from 'mobx-react';
import moment from "moment";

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
    setStartDateWithZoom,
    setEndDateWithZoom,
  } = props;

  const { isTimelineOpen } = useUIStore();

  const useStyles = makeStyles({
    root: {
      width: sliderWidth,
    },
  });
  const classes = useStyles(sliderWidth);

  const handleSliderChange = (event, newValue) => {
    if (newValue * 10 === endDateWithZoom.diff(startDate) && !endDateWithZoom.isSame(endDate)) {
      // slider end
      const newEnd = moment(startDateWithZoom.diff(0) + 1000);
      if (newEnd.diff(endDate) > 0) {
        setStartDateWithZoom(
          moment(endDateWithZoom.diff(0) - endDateWithZoom.diff(startDateWithZoom)),
        );
        setEndDateWithZoom(endDate);
        onChange((endDate.diff(startDate)) / 10);
      } else {
        setStartDateWithZoom(moment(startDateWithZoom.diff(0) + 1000));
        setEndDateWithZoom(newEnd);
        onChange(newValue + 100);
      }
    } else if (newValue * 10 === startDateWithZoom.diff(startDate)
      && !startDateWithZoom.isSame(startDate)) {
      // slider start
      const newStart = moment(startDateWithZoom.diff(0) - 1000);
      if (newStart.diff(startDate) < 0) {
        setStartDateWithZoom(startDate);
        setEndDateWithZoom(
          moment(startDate.diff(0) - endDateWithZoom.diff(startDateWithZoom)),
        );
        onChange(0);
      } else {
        setStartDateWithZoom(newStart);
        setEndDateWithZoom(moment(endDateWithZoom.diff(0) - 1000));
        onChange(newValue - 100);
      }
    } else {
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
      {
        isTimelineOpen && (
          <div className="line-slider">
            <LineSlider
              startDate={startDate}
              endDate={endDate}
              startDateWithZoom={startDateWithZoom}
              endDateWithZoom={endDateWithZoom}
            />
          </div>
        )
      }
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
