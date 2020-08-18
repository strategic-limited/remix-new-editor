import React, { Fragment, useMemo } from 'react';

import * as popcornConstants from '../../../../lib/constants/popcorn';
import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';
import {SOCIAL_TYPES} from "../../../../lib/constants/popcorn";
import { FB_PLUGINS } from "../../../../lib/constants/settings/social";

const Basic = ({ values, fields, onChange }) => {
  console.log(values);
  console.log(fields);
  const typeValue = useMemo(() => {
    const valueType = values[popcornConstants.TYPE];
    const typeItems = fields[popcornConstants.TYPE].items;
    if (valueType === popcornConstants.POPCORN_ELEMENT_TYPES.SOCIAL || !valueType) {
      const result = typeItems.filter(item => item.value === fields[popcornConstants.TYPE].default);
      return result[0].value;
    }
    return valueType;
  }, [values[popcornConstants.TYPE]]);

  const viewWarning = useMemo(() => {
    if (values.type === SOCIAL_TYPES.FB_LIKE
      || values.type === SOCIAL_TYPES.FB_PAGE
      || values.type === SOCIAL_TYPES.FB_COMMENTS_EMBED) {
      return true;
    }
    return false;
  }, [values.type]);

  return (
    <Fragment>
      <div className="social-settings__block">
        <FieldBuilder
          label={fields[popcornConstants.START].label}
          type={fields[popcornConstants.START].type}
          value={values[popcornConstants.START] || fields[popcornConstants.START].default}
          name={popcornConstants.START}
          onChange={onChange}
          className="social-settings__time"
        />
        <FieldBuilder
          label={fields[popcornConstants.END].label}
          type={fields[popcornConstants.END].type}
          value={values[popcornConstants.END] || fields[popcornConstants.END].default}
          name={popcornConstants.END}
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
        type={fields[popcornConstants.TYPE].type}
        label={fields[popcornConstants.TYPE].label}
        value={typeValue}
        name={popcornConstants.TYPE}
        onChange={onChange}
        items={fields[popcornConstants.TYPE].items}
        className="social-settings__input"
      />
      <FieldBuilder
        type={fields[popcornConstants.HREF].type}
        label={fields[popcornConstants.HREF].label}
        value={values[popcornConstants.HREF] || fields[popcornConstants.HREF].default}
        name={popcornConstants.HREF}
        onChange={onChange}
        items={fields[popcornConstants.HREF].items}
        className="social-settings__input"
      />

      {
        (values.type === SOCIAL_TYPES.FB_PAGE
          || values.type === SOCIAL_TYPES.FB_COMMENTS_EMBED
          || values.type === SOCIAL_TYPES.FB_POST) && (
          <FieldBuilder
            type={fields[popcornConstants.WIDTH].type}
            label={fields[popcornConstants.WIDTH].label}
            value={values[popcornConstants.WIDTH] || FB_PLUGINS[values.type].width}
            name={popcornConstants.WIDTH}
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
            type={fields[popcornConstants.HEIGHT].type}
            label={fields[popcornConstants.HEIGHT].label}
            value={values[popcornConstants.HEIGHT] || FB_PLUGINS[values.type].height}
            name={popcornConstants.HEIGHT}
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
