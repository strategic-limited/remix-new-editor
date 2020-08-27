import React, { Fragment } from 'react';
import classnames from 'classnames';

import GoogleFontsLoader from '../../../wizard/editor/GoogleFontsLoader';

import PropTypes from '../../../../lib/PropTypes';

import { rgba2hex } from '../../../../lib/lottie/utils';

import { showInfo } from '../../../../lib/services/alertService';
import FieldBuilder from '../../../form/FieldBuilder';
import fonts from '../../../../lib/constants/fonts';
import {
  iconAlignmentAdvanced,
  WARNING,
  CONTENT_RESPONSIVE,
} from '../../../../lib/constants/settings/vrtext-element';

const Advanced = ({ values, fields, onChange }) => {
  const {
    fontFamily,
    fontSize,
    alignment,
    fontColor,
    shadow,
    stroke,
    background,
    shadowColor,
    strokeColor,
    backgroundColor,
    fontDecorations,
  } = values;
  console.log('Advanced values => ', values)
  const handleChange = (option, fieldName) => {
    if (fieldName && !option.responsive) {
      showInfo(CONTENT_RESPONSIVE, WARNING);
    }
    onChange({ [fields.fontDecorations.name]: { ...fontDecorations, ...option } });
  };

  const checkboxBoxShadow = (value) => {
    onChange({ ...value, shadowColor: shadowColor || fields.shadowColor.default });
  };

  const checkboxStroke = (value) => {
    onChange({ ...value, strokeColor: strokeColor || fields.strokeColor.default });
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
          disabled={!values.background}
          name={fields.backgroundColor.name}
          {...fields.backgroundColor}
          onChange={handleChangeColor}
          className="font-color-container-input"
        />
        <FieldBuilder
          value={background || fields.background.default}
          name={fields.background.name}
          {...fields.background}
          onChange={checkboxBackground}
        />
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
    alignment: PropTypes.string,
    fontColor: PropTypes.string,
    shadow: PropTypes.boolean,
    stroke: PropTypes.boolean,
    background: PropTypes.boolean,
    shadowColor: PropTypes.string,
    strokeColor: PropTypes.string,
    backgroundColor: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    fontFamily: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
    fontSize: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.number,
    }),
    fontDecorations: PropTypes.shape({
      bold: PropTypes.shape({
        name: PropTypes.string,
      }),
      italics: PropTypes.shape({
        name: PropTypes.string,
      }),
      responsive: PropTypes.shape({
        name: PropTypes.string,
      }),
      name: PropTypes.string,
      default: PropTypes.shape(),
    }),
    alignment: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
    fontColor: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
    shadow: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.bool,
    }),
    stroke: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.bool,
    }),
    background: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.bool,
    }),
    shadowColor: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
    strokeColor: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
    backgroundColor: PropTypes.shape({
      name: PropTypes.string,
      default: PropTypes.string,
    }),
  }),
};

export default Advanced;
