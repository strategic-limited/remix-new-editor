import React, { Fragment, useMemo } from 'react';

import { FB_PLUGINS } from '../../../../lib/constants/settings/social';
import {
  SOCIAL_TYPES,
  POPCORN_ELEMENT_TYPES,
  TYPE,
  START,
  END,
  HREF,
  WIDTH,
  HEIGHT,
} from '../../../../lib/constants/popcorn';
import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';

const Basic = ({ values, fields, onChange }) => {
  const typeValue = useMemo(() => {
    const valueType = values[TYPE];
    const typeItems = fields[TYPE].items;
    if (valueType === POPCORN_ELEMENT_TYPES.SOCIAL || !valueType) {
      const result = typeItems.filter(item => item.value === fields[TYPE].default);
      return result[0].value;
    }
    return valueType;
  }, [values[TYPE]]);

  const viewWarning = useMemo(() => {
    if (values.type === SOCIAL_TYPES.FB_LIKE
      || values.type === SOCIAL_TYPES.FB_PAGE
      || values.type === SOCIAL_TYPES.FB_COMMENTS_EMBED || values.type === SOCIAL_TYPES.FB_POST) {
      return true;
    }
    return false;
  }, [values.type]);

  return (
    <Fragment>
      <div className="social-settings__block">
        <FieldBuilder
          label={fields[START].label}
          type={fields[START].type}
          value={values[START] || fields[START].default}
          name={START}
          onChange={onChange}
          className="social-settings__time"
        />
        <FieldBuilder
          label={fields[END].label}
          type={fields[END].type}
          value={values[END] || fields[END].default}
          name={END}
          onChange={onChange}
          className="social-settings__time"
        />
      </div>

      {viewWarning && (
        <p className="social-settings__warning">
          {`For "${FB_PLUGINS[values.type].title}" we use Facebook plugins. The dimensions in the editor and player may differ on different devices. Please be careful.`}
        </p>
      )}

      <FieldBuilder
        type={fields[TYPE].type}
        label={fields[TYPE].label}
        value={typeValue}
        name={TYPE}
        onChange={onChange}
        items={fields[TYPE].items}
        className="social-settings__input"
      />
      <FieldBuilder
        type={fields[HREF].type}
        label={fields[HREF].label}
        value={values[HREF] || fields[HREF].default}
        name={HREF}
        onChange={onChange}
        items={fields[HREF].items}
        className="social-settings__input"
      />

      {
        (values.type === SOCIAL_TYPES.FB_PAGE
          || values.type === SOCIAL_TYPES.FB_COMMENTS_EMBED
          || values.type === SOCIAL_TYPES.FB_POST) && (
          <FieldBuilder
            type={fields[WIDTH].type}
            label={fields[WIDTH].label}
            value={values[WIDTH] || FB_PLUGINS[values.type].width}
            name={WIDTH}
            onChange={onChange}
            minValue={FB_PLUGINS[values.type].minWidth}
            maxValue={FB_PLUGINS[values.type].maxWidth}
            containerClassName="social-settings-slider-block"
            sliderClassName="video-settings-slider"
            inputClassName="video-settings-slider-input"
            labelClassName="map-settings-zoom-label"
          />
        )
      }

      {
        values.type === SOCIAL_TYPES.FB_PAGE && (
          <FieldBuilder
            type={fields[HEIGHT].type}
            label={fields[HEIGHT].label}
            value={values[HEIGHT] || FB_PLUGINS[values.type].height}
            name={HEIGHT}
            onChange={onChange}
            minValue={FB_PLUGINS[values.type].minHeight}
            maxValue={FB_PLUGINS[values.type].maxHeight}
            containerClassName="social-settings-slider-block"
            sliderClassName="video-settings-slider"
            inputClassName="video-settings-slider-input"
            labelClassName="map-settings-zoom-label"
          />
        )
      }
    </Fragment>
  );
};

Basic.propTypes = {
  values: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
    title: PropTypes.string,
    zoom: PropTypes.number,
    heading: PropTypes.number,
    pitch: PropTypes.number,
    type: PropTypes.string,
    fullscreen: PropTypes.bool,
    location: PropTypes.string,
    transition: PropTypes.arrayOf(PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
    })),
  }),
  fields: PropTypes.shape({
    start: PropTypes.shape({
      type: PropTypes.string,
      label: PropTypes.string,
    }),
    end: PropTypes.shape({
      type: PropTypes.string,
      label: PropTypes.string,
    }),
    zoom: PropTypes.shape({
      default: PropTypes.number,
      label: PropTypes.string,
      maxValue: PropTypes.number,
      step: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number,
      ]),
      type: PropTypes.string,
    }),
    fullscreen: PropTypes.shape({
      default: PropTypes.bool,
      label: PropTypes.string,
      type: PropTypes.string,
    }),
    heading: PropTypes.shape({
      default: PropTypes.number,
      label: PropTypes.string,
      type: PropTypes.string,
    }),
    location: PropTypes.shape({
      default: PropTypes.string,
      label: PropTypes.string,
      type: PropTypes.string,
    }),
    pitch: PropTypes.shape({
      default: PropTypes.number,
      label: PropTypes.string,
      type: PropTypes.string,
    }),
    transition: PropTypes.shape({
      default: PropTypes.string,
      items: PropTypes.arrayOf(PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      })),
      label: PropTypes.string,
      type: PropTypes.string,
    }),
    type: PropTypes.shape({
      default: PropTypes.string,
      items: PropTypes.arrayOf(PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      })),
      label: PropTypes.string,
      type: PropTypes.string,
    }),
  }),
  onChange: PropTypes.func,
};

export default Basic;
