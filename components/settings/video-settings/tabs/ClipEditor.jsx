import React, {useCallback, useEffect, useMemo} from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../../lib/PropTypes';

import * as popcornConstants from '../../../../lib/constants/popcorn';

import FieldBuilder from '../../../form/FieldBuilder';
import useUIStore from '../../../hooks/useUIStore';

const ClipEditor = observer(({ values, fields, onChange }) => {
  const {
    mute,
    volume,
    title,
    start,
    end,
  } = values;

  const changeMute = useCallback((field) => {
    onChange({ mute: !field.mute });
    if (!field.mute) {
      onChange({ volume: 0 });
    }
  }, [mute]);

  const changeVolume = useCallback((field) => {
    onChange(field);
    if (field.volume > 0 && mute) {
      onChange({ mute: false });
    }

    if (field.volume === 0 && !mute) {
      onChange({ mute: true });
    }
  }, [volume, mute]);

  return (
    <div className="video-settings-container">
      <div className="video-settings__block">
        <div className="video-settings__block-checkboxes">
          <FieldBuilder
            label={fields[popcornConstants.MUTE].label}
            type={fields[popcornConstants.MUTE].type}
            value={values[popcornConstants.MUTE] !== undefined
              ? !mute : !fields[popcornConstants.MUTE].default}
            name={popcornConstants.MUTE}
            onChange={changeMute}
          />
        </div>

        <FieldBuilder
          label={fields[popcornConstants.VOLUME].label}
          type={fields[popcornConstants.VOLUME].type}
          value={volume !== undefined ? volume : fields[popcornConstants.VOLUME].default}
          name={popcornConstants.VOLUME}
          onChange={changeVolume}
          containerClassName="video-settings-slider-block"
          sliderClassName="video-settings-slider"
          inputClassName="video-settings-slider-input"
        />
      </div>

      <FieldBuilder
        label={fields[popcornConstants.TITLE].label}
        type={fields[popcornConstants.TITLE].type}
        value={title || fields[popcornConstants.TITLE].default}
        name={popcornConstants.TITLE}
        onChange={onChange}
      />

      <div className="video-settings__timer">
        <FieldBuilder
          label={fields[popcornConstants.START].label}
          type={fields[popcornConstants.START].type}
          value={start || fields[popcornConstants.START].default}
          name={popcornConstants.START}
          onChange={onChange}
          className="video-settings__time"
        />
        <FieldBuilder
          label={fields[popcornConstants.END].label}
          type={fields[popcornConstants.END].type}
          value={end}
          name={popcornConstants.END}
          onChange={onChange}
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
