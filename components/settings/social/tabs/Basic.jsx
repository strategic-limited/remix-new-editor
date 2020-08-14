import React, { Fragment, useMemo } from 'react';

import * as popcornConstants from '../../../../lib/constants/popcorn';
import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';

const Basic = ({ values, fields, onChange }) => {
  const typeValue = useMemo(() => {
    const valueType = values[popcornConstants.TYPE];
    const typeItems = fields[popcornConstants.TYPE].items;
    if (valueType === popcornConstants.POPCORN_ELEMENT_TYPES.SOCIAL || !valueType) {
      const result = typeItems.filter(item => item.value === fields[popcornConstants.TYPE].default);
      return result[0].value;
    }
    return valueType;
  }, [values[popcornConstants.TYPE]]);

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
    </Fragment>
  );
};

Basic.propTypes = {
  values: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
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
