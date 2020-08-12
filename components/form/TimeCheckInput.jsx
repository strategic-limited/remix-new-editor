import React from 'react';

import { observer } from 'mobx-react';
import PropTypes from '../../lib/PropTypes';
import {
  END,
  POPCORN_ELEMENT_TYPES,
  START,
} from '../../lib/constants/popcorn';

import useProjectStore from '../hooks/useProjectStore';
import { MAX_DURATION, SANTISECOND } from '../../lib/constants/project';
import TimeInput from './TimeInput';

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

  const onEdit = (newValue) => {
    const type = element && element.type;
    const start = element && element.start;
    const end = element && element.end;
    const isPause = type === POPCORN_ELEMENT_TYPES.PAUSE;
    const currentDuration = duration / SANTISECOND;
    const maxDuration = MAX_DURATION / SANTISECOND;
    const elementDuration = (end - start);
    const isStart = label.toLowerCase() === START;
    const isEnd = label.toLowerCase() === END;
    if ((Math.ceil(value * 100) / 100) !== newValue && newValue >= 0 && newValue <= maxDuration) {
      if (isPause) {
        onChange(newValue);
      }
      if (!isPause) {
        if (isStart) {
          const newEnd = isStart ? newValue + elementDuration : newValue;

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
          }
        }
      }
    }
  };

  return (
    <TimeInput
      name={name}
      value={value}
      className={className}
      onEnter={onEnter}
      labelClassName={labelClassName}
      onChange={onEdit}
      label={label}
      inputClassName={inputClassName}
      disabled={disabled}
      placeholder={placeholder}
    />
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
