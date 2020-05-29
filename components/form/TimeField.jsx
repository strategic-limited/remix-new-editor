import React from 'react';
import TimeField from 'react-simple-timefield';
import moment from 'moment';
import classnames from 'classnames';

import { TIME_DISPLAY_FORMAT } from '../../lib/constants/formats';

import PropTypes from '../../lib/PropTypes';

const DEFAULT_TIME_VALUE = '0:00:00';

const Time = (
  {
    value,
    onChange,
    showSeconds,
    label,
    containerClassName,
    labelClassName,
    inputClassName,
    name,
  }) => {
  const formattedValue = seconds => {
    if (!seconds) {
      return DEFAULT_TIME_VALUE;
    }

    const duration = moment.duration({ seconds });
    return moment({ minutes: 0, seconds: 0 }).add(duration).format(TIME_DISPLAY_FORMAT);
  };

  const onEdit = (e, data) => {
    const time = moment(data, TIME_DISPLAY_FORMAT);
    const diffTime = moment({ minutes: 0, seconds: 0 });
    onChange(moment.duration(time.diff(diffTime)).asSeconds());
  };

  return (
    <div className={classnames('time-field', containerClassName)}>
      {label && (<label htmlFor={name} className={classnames(labelClassName)}>{label}</label>)}
      <TimeField
        value={formattedValue(value)}
        onChange={onEdit}
        showSeconds={showSeconds}
        className={inputClassName}
        id={name}
      />
    </div>
  );
};

Time.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  showSeconds: PropTypes.bool,
  label: PropTypes.string,
  containerClassName: PropTypes.string,
  labelClassName: PropTypes.string,
  inputClassName: PropTypes.string,
  name: PropTypes.string.required,
};

Time.defaultProps = {
  showSeconds: true,
};

export default Time;
