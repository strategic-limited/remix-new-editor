import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../../lib/PropTypes';

import * as popcornConstants from '../../../../lib/constants/popcorn';

import FieldBuilder from '../../../form/FieldBuilder';
import useUIStore from '../../../hooks/useUIStore';

const ClipEditor = observer(({ values, fields, onChange }) => {
  console.log(fields);

  return (
    <div className="video-settings-container">
      <FieldBuilder
        label={fields[popcornConstants.START].label}
        type={fields[popcornConstants.START].type}
        value={values[popcornConstants.START] || fields[popcornConstants.START].default}
        name={popcornConstants.START}
        onChange={onChange}
        className="image-settings__time"
      />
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
