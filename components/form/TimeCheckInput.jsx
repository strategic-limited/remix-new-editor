import React from 'react';
import classnames from 'classnames';
import moment from 'moment';
import NumberFormat from 'react-number-format';

import { observer } from 'mobx-react';
import PropTypes from '../../lib/PropTypes';
import { TIME_DISPLAY_FORMAT } from '../../lib/constants/formats';
import {
  END,
  POPCORN_ELEMENT_TYPES,
  START,
} from '../../lib/constants/popcorn';

import useProjectStore from '../hooks/useProjectStore';
import { MAX_DURATION, SANTISECOND } from '../../lib/constants/project';

const DEFAULT_TIME_VALUE = '00:00:00';

const TimeCheckInput = observer(({
  name,
  label,
  onChange,
  onEnter,
  disabled,
  inputClassName,
  labelClassName,
  className,
  placeholder,
  value,
  element,
}) => {
  const projectStore = useProjectStore();
  const { duration, updateVideoDuration, updateStartEnd, findAndUpdate } = projectStore;
  const conditionalProps = {};

  if (onEnter) {
    conditionalProps.onKeyPress = ({ which, target: { value: v } }) => {
      if (which === 13) {
        onEnter(v);
      }
    };
  }

  const onEdit = ({ formattedValue }) => {
    const validValue = `${formattedValue
      .substring(0, 1).replace(/[6-9]/, 5)
    + formattedValue.substring(1, 2)}:${
      +formattedValue.substring(3, 4).replace(/[6-9]/, 5)
    }${formattedValue.substring(4, 8)}`;

    const time = moment(validValue, TIME_DISPLAY_FORMAT);
    const diffTime = moment({ minutes: 0, seconds: 0 });
    const newValue = moment.duration(time.diff(diffTime)).asSeconds();
    const type = element && element.type;
    const start = element && element.start;
    const end = element && element.end;
    const isPause = type === POPCORN_ELEMENT_TYPES.PAUSE;
    const currentDuration = duration / SANTISECOND;
    const maxDuration = MAX_DURATION / SANTISECOND;
    const elementDuration = (end - start);
    const isStart = label.toLowerCase() === START;
    const isEnd = label.toLowerCase() === END;
    if ((Math.ceil(value * 100) / 100) !== newValue) {
      if (isPause) {
        onChange(newValue);
      }
      if (!isPause) {
        if (isStart) {
          const newEnd = newValue + elementDuration;
          if (newValue < maxDuration - elementDuration && newEnd > newValue) {
            onChange(newValue);
            if (newEnd > currentDuration) {
              updateVideoDuration(newEnd);
            }
            updateStartEnd(element.id, newValue, newEnd);
            findAndUpdate(element.id, { end: newEnd }, true);
          } else {
            updateStartEnd(element.id, maxDuration - elementDuration, maxDuration);
            updateVideoDuration(maxDuration);
          }
        }
        if (isEnd) {
          if (newValue > currentDuration) {
            updateVideoDuration(newValue);
          }
          if (newValue > start) {
            onChange(newValue);
          } else {
            updateStartEnd(element.id,
              start, end);
          }
        }
      }
    }
  };

  const formattedValue = seconds => {
    if (!seconds) {
      return DEFAULT_TIME_VALUE;
    }

    const newValue = moment.duration({ seconds });
    return moment({ minutes: 0, seconds: 0 }).add(newValue).format(TIME_DISPLAY_FORMAT);
  };

  return (
    <div className={classnames(className)}>
      <label htmlFor={name} className={classnames(labelClassName)}>{label}</label>
      <NumberFormat
        placeholder={placeholder}
        disabled={disabled}
        format="##:##.##"
        displayType="input"
        name={name}
        id={name}
        onValueChange={onEdit}
        className={classnames('time-input input-field', inputClassName)}
        value={formattedValue(value)}
        type="tel"
        allowNegative={false}
      />
    </div>
  );
});

TimeCheckInput.propTypes = {
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func,
  label: PropTypes.string,
  onEnter: PropTypes.func,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
  labelClassName: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.shape({})]),
  element: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.shape({})]),
};

TimeCheckInput.defaultProps = {
  label: '',
  disabled: false,
  onChange: () => {},
};

export default TimeCheckInput;
