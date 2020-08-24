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

const ValidationTimeInput = observer(({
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
  const { duration, updateVideoDuration, updateStartEnd } = useProjectStore();

  const onEdit = async (newValue) => {
    if (value !== newValue) {
      const type = element && element.type;
      const start = element && element.start;
      const end = element && element.end;
      const currentDuration = duration / SANTISECOND;
      const maxDuration = MAX_DURATION / SANTISECOND;
      const isStart = label.toLowerCase() === START;
      const isEnd = label.toLowerCase() === END;
      switch (type) {
        case POPCORN_ELEMENT_TYPES.PAUSE: {
          const newPauseEnd = newValue + (end - start);
          if (newPauseEnd > currentDuration && newPauseEnd < maxDuration) {
            await updateVideoDuration(newPauseEnd);
            updateStartEnd(element.id, newValue, newPauseEnd);
          } else if (newPauseEnd > maxDuration) {
            await updateVideoDuration(maxDuration);
            updateStartEnd(element.id, maxDuration - 5, maxDuration);
          } else {
            updateStartEnd(element.id, newValue, newPauseEnd);
          }
          break;
        }
        case POPCORN_ELEMENT_TYPES.SEQUENCER: {
          if (isStart) {
            const elementDuration = end - start;
            const newEnd = +(newValue + elementDuration).toFixed(2);

            if (newEnd < currentDuration) {
              updateStartEnd(element.id, newValue, newEnd);
            } else if (newEnd > currentDuration && newEnd < maxDuration) {
              await updateVideoDuration(newEnd);
              updateStartEnd(element.id, newValue, newEnd);
            } else {
              if (currentDuration < maxDuration) {
                await updateVideoDuration(maxDuration);
              }
              const criticalStart = newValue <= maxDuration - 2 ? newValue : maxDuration - 2;
              updateStartEnd(element.id, criticalStart, maxDuration);
            }
          }
          if (isEnd) {
            if (newValue > start) {
              if (newValue > maxDuration) {
                await updateVideoDuration(maxDuration);
                onChange(maxDuration);
              } else if (newValue > (start + element.duration)) {
                onChange(start + element.duration);
                if ((start + element.duration) > currentDuration) {
                  await updateVideoDuration(start + element.duration);
                }
              } else {
                onChange(newValue);
              }
            } else {
              let newStart = start - (end - newValue);
              if (newStart < 0) {
                newStart = 0;
              }
              updateStartEnd(element.id, newStart, newValue);
            }
          }
          break;
        }
        default: {
          if (newValue > currentDuration) {
            updateVideoDuration(newValue);
          }
          if (isStart) {
            if (newValue === end) {
              updateStartEnd(element.id, newValue, (end - start + newValue));
            } else if (newValue > end) {
              const newEnd = newValue + 1;
              if (newEnd > currentDuration) {
                if (newEnd > maxDuration) {
                  await updateVideoDuration(maxDuration);
                  updateStartEnd(element.id, maxDuration - 2, maxDuration);
                } else {
                  await updateVideoDuration(newEnd);
                  updateStartEnd(element.id, newValue, newEnd);
                }
              } else {
                updateStartEnd(element.id, newValue, newEnd);
              }
            } else {
              onChange(newValue);
            }
          }
          if (isEnd) {
            if (newValue === start) {
              let newStart = newValue - (end - start);
              if (newStart < 0) {
                newStart = 0;
              }
              updateStartEnd(element.id, newStart, newValue);
            } else if (newValue < start) {
              const newStart = newValue - 1;
              if (newStart < 0) {
                updateStartEnd(element.id, 0, newValue);
              } else {
                updateStartEnd(element.id, newStart, newValue);
              }
            } else {
              onChange(newValue);
            }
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

ValidationTimeInput.propTypes = {
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func,
  label: PropTypes.string,
  onEnter: PropTypes.func,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
  labelClassName: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.shape()]),
  element: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.shape()]).isRequired,
};

ValidationTimeInput.defaultProps = {
  label: '',
  disabled: false,
  onChange: () => {},
};

export default ValidationTimeInput;
