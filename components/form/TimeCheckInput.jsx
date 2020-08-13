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
    if (value !== newValue) {
      const type = element && element.type;
      const start = element && element.start;
      const end = element && element.end;
      const currentDuration = duration / SANTISECOND;
      const maxDuration = MAX_DURATION / SANTISECOND;
      const isStart = label.toLowerCase() === START;
      const isEnd = label.toLowerCase() === END;
      switch (true) {
        case type === POPCORN_ELEMENT_TYPES.PAUSE:
          onChange(newValue);
          break;
        case type === POPCORN_ELEMENT_TYPES.SEQUENCER:
          if (isStart) {
            const elementDuration = (end - start);
            const newEnd = newValue + elementDuration;
            if (newValue < maxDuration - elementDuration) {
              if (newValue < end) {
                onChange(newValue);
                findAndUpdate(element.id, { end: newEnd }, true);
                updateStartEnd(element.id, newValue, newEnd);
              } else {
                findAndUpdate(element.id, { end: newValue });
              }
              if (newEnd > currentDuration) {
                updateVideoDuration(newEnd);
              }
            } else {
              updateVideoDuration(maxDuration);
              updateStartEnd(element.id, maxDuration - elementDuration, maxDuration);
            }
          }
          if (isEnd) {
            if (newValue > currentDuration) {
              updateVideoDuration(newValue);
            }
            if (newValue > start) {
              onChange(newValue);
            } else {
              findAndUpdate(element.id, { start: newValue });
            }
          }
          break;
        default:
          if (newValue > currentDuration) {
            updateVideoDuration(newValue);
          }
          if (isStart) {
            if (newValue < end) {
              onChange(newValue);
            } else {
              findAndUpdate(element.id, { end: newValue });
            }
          }
          if (isEnd) {
            if (newValue > start) {
              onChange(newValue);
            } else {
              findAndUpdate(element.id, { start: newValue });
            }
          }
          break;
      }
    }
  };

  return (
    <TimeInput
      name={name}
      value={value}
      className={className}
      onBlur={onEdit}
      onEnter={onEdit}
      labelClassName={labelClassName}
      label={label}
      inputClassName={inputClassName}
      disabled={disabled}
      placeholder={placeholder}
      min={0}
      max={MAX_DURATION}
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
