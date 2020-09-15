import React, { Fragment } from 'react';
import classnames from 'classnames';

import GoogleFontsLoader from '../../../wizard/editor/GoogleFontsLoader';

import PropTypes from '../../../../lib/PropTypes';

import { rgba2hex } from '../../../../lib/lottie/utils';

import { showInfo } from '../../../../lib/services/alertService';
import FieldBuilder from '../../../form/FieldBuilder';
import fonts from '../../../../lib/constants/fonts';
import {
  WARNING,
  CONTENT_RESPONSIVE,
} from '../../../../lib/constants/settings/vrtext-element';

const Advanced = ({ values, fields, onChange }) => {
  const {
    fontFamily,
    fontColor,
    background,
    shadowColor,
    strokeColor,
    backgroundColor,
    fontDecorations,
  } = values;
console.log('values => ',values);
  console.log('fields => ',fields);
  const handleChange = (option, fieldName) => {
    if (fieldName && !option.responsive) {
      showInfo(CONTENT_RESPONSIVE, WARNING);
    }
    onChange({ [fields.fontDecorations.name]: { ...fontDecorations, ...option } });
  };

  const checkboxBackground = (value) => {
    onChange({ ...value, backgroundColor: backgroundColor || fields.backgroundColor.default });
  };

  const handleChangeColor = (rgbColor) => {
    onChange({ [Object.keys(rgbColor).join()]: rgba2hex(Object.values(rgbColor).join()) });
  };

  return (
    <Fragment>
      <div className="advanced-settings-container">
        <div className="font-section">
          <GoogleFontsLoader fonts={fonts} />
          <FieldBuilder
            value={fontFamily || fields.fontFamily.default}
            name={fields.fontFamily.name}
            {...fields.fontFamily}
            onChange={onChange}
            className="font-section__input"
          />
        </div>
      </div>
      <div className="font-color-container">
        <FieldBuilder
          value={backgroundColor || fields.backgroundColor.default}
          disabled={values.background}
          name={fields.backgroundColor.name}
          {...fields.backgroundColor}
          onChange={handleChangeColor}
          className="font-color-container-input"
        />
        {/*<FieldBuilder*/}
        {/*  value={background || fields.background.default}*/}
        {/*  name={fields.background.name}*/}
        {/*  {...fields.background}*/}
        {/*  onChange={checkboxBackground}*/}
        {/*/>*/}
      </div>
      <div className="font-decoration-section">
        <div className="font-decoration-container">
          <FieldBuilder
            value={fontDecorations ? fontDecorations.bold : fields.fontDecorations.default.bold}
            name={fields.fontDecorations.bold.name}
            {...fields.fontDecorations.bold}
            onChange={(v) => handleChange(v)}
          />
        </div>
      </div>
    </Fragment>
  );
};

Advanced.propTypes = {
  values: PropTypes.shape({
    fontFamily: PropTypes.string,
    fontSize: PropTypes.number,
    fontDecorations: PropTypes.shape({
      bold: PropTypes.boolean,
      italics: PropTypes.boolean,
      responsive: PropTypes.boolean,
    }),
    fontColor: PropTypes.string,
    background: PropTypes.boolean,
    backgroundColor: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    fontFamily: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
    fontDecorations: PropTypes.shape({
      bold: PropTypes.shape({
        name: PropTypes.string,
      }),
      name: PropTypes.string,
      default: PropTypes.shape(),
    }),
    fontColor: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
    background: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.bool,
    }),
    backgroundColor: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
  }),
};

export default Advanced;
