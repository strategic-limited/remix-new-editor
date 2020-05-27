import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../../lib/PropTypes';

import * as popcornConstants from '../../../../lib/constants/popcorn';

import FieldBuilder from '../../../form/FieldBuilder';
import useUIStore from '../../../hooks/useUIStore';

const ClipEditor = observer(({ values, fields, onChange }) => {
  console.log(fields);

  const chanageEnd = (field) => {
    const value = field.end;
    // if (value > values[popcornConstants.END]) {
    //   return;
    // }
    onChange(field);
  };

  return (
    <div className="video-settings-container">
      <div className="video-settings__timer">
        <FieldBuilder
          label={fields[popcornConstants.START].label}k
          type={fields[popcornConstants.START].type}
          value={values[popcornConstants.START] || fields[popcornConstants.START].default}
          name={popcornConstants.START}
          onChange={onChange}
          className="video-settings__time"
        />
        <FieldBuilder
          label={fields[popcornConstants.END].label}
          type={fields[popcornConstants.END].type}
          value={values[popcornConstants.END]}
          name={popcornConstants.END}
          onChange={chanageEnd}
          className="video-settings__time"
        />
      </div>
    </div>
  );
});

ClipEditor.propTypes = {
  values: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    start: PropTypes.shape({}),
    end: PropTypes.shape({}),
  }),
};

export default ClipEditor;
