import React, { Fragment, useMemo } from 'react';

import * as popcornConstants from '../../../../lib/constants/popcorn';
import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';

const Basic = ({ values, fields, onChange }) => {
  const typeValue = useMemo(() => {
    const valueType = values[popcornConstants.TYPE];
    const typeItems = fields[popcornConstants.TYPE].items;
    if (valueType === popcornConstants.POPCORN_ELEMENT_TYPES.GOOGLE_MAP || !valueType) {
      const result = typeItems.filter(item => item.value === fields[popcornConstants.TYPE].default);
      return result[0].value;
    }
    return valueType;
  }, [values[popcornConstants.TYPE]]);

  return (
    <Fragment>
      <div className="map-settings__block">
        <div>
          <FieldBuilder
            label={fields[popcornConstants.START].label}
            type={fields[popcornConstants.START].type}
            value={values[popcornConstants.START] || fields[popcornConstants.START].default}
            name={popcornConstants.START}
            onChange={onChange}
            className="map-settings__time"
          />
        </div>
        <FieldBuilder
          label={fields[popcornConstants.END].label}
          type={fields[popcornConstants.END].type}
          value={values[popcornConstants.END] || fields[popcornConstants.END].default}
          name={popcornConstants.END}
          onChange={onChange}
          className="map-settings__time"
        />
        <FieldBuilder
          label={fields[popcornConstants.ZOOM].label}
          type={fields[popcornConstants.ZOOM].type}
          value={values[popcornConstants.ZOOM]
            !== undefined ? values[popcornConstants.ZOOM] : fields[popcornConstants.ZOOM].default}
          name={popcornConstants.ZOOM}
          onChange={onChange}
          maxValue={fields[popcornConstants.ZOOM].maxValue}
          containerClassName="map-settings-slider-block"
          sliderClassName="video-settings-slider"
          inputClassName="video-settings-slider-input"
          labelClassName="map-settings-zoom-label"
        />
      </div>

      <div className="map-settings__block">
        <div className="map-settings__block-child">
          <span className="map-settings__text">Map Type</span>
        </div>
        <FieldBuilder
          type={fields[popcornConstants.TYPE].type}
          value={typeValue}
          name={popcornConstants.TYPE}
          onChange={onChange}
          items={fields[popcornConstants.TYPE].items}
        />
      </div>

      <div className="map-settings__block">
        <div className="map-settings__block-child">
          <span className="map-settings__text">Location</span>
        </div>
      </div>

      <div className="map-settings__block">
        <div className="map-settings__block-child">
          <span className="map-settings__text">Transition</span>
        </div>
      </div>
    </Fragment>
  );
};

Basic.propTypes = {
  values: PropTypes.shape(),
  fields: PropTypes.shape(),
  onChange: PropTypes.func,
};

export default Basic;
