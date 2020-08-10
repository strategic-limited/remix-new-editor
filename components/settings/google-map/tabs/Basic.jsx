import React, { Fragment } from 'react';

import FieldBuilder from '../../../form/FieldBuilder';
import * as popcornConstants from '../../../../lib/constants/popcorn';

const Basic = ({ values, fields, onChange }) => {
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

export default Basic;
