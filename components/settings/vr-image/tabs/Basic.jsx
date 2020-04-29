import React, { Fragment } from 'react';

import PropTypes from '../../../../lib/PropTypes';
import * as popcornConstants from '../../../../lib/constants/popcorn';

import FieldBuilder from '../../../form/FieldBuilder';

const Basic = ({ values, fields, onChange, handleClose }) => {
  return (
    <Fragment>
      <div className="vrimage-settings__block">
        <FieldBuilder
          label={fields[popcornConstants.START].label}
          type={fields[popcornConstants.START].type}
          value={values[popcornConstants.START] || fields[popcornConstants.START].default}
          name={popcornConstants.START}
          onChange={onChange}
          className="vrimage-settings__time"
        />
        <FieldBuilder
          label={fields[popcornConstants.END].label}
          type={fields[popcornConstants.END].type}
          value={values[popcornConstants.END] || fields[popcornConstants.END].default}
          name={popcornConstants.END}
          onChange={onChange}
          className="vrimage-settings__time"
        />
      </div>

      <div className="vrimage-settings__block">
        <div className="image-settings__cell--first">
          <FieldBuilder
            label={fields[popcornConstants.TITLE].label}
            type={fields[popcornConstants.TITLE].type}
            value={values[popcornConstants.TITLE] || fields[popcornConstants.TITLE].default}
            name={popcornConstants.TITLE}
            onChange={onChange}
            className="vrimage-settings__field"
          />
        </div>
        <div className="image-settings__cell--second">
          <button className="image-settings__button">Personalized Image!</button>
        </div>
      </div>
    </Fragment>
  );
};

Basic.propTypes = {
  // values: PropTypes.shape({
  //   [popcornConstants.START]: PropTypes.number,
  //   [popcornConstants.END]: PropTypes.number,
  //   [popcornConstants.LINKSRC]: PropTypes.string,
  //   [popcornConstants.TITLE]: PropTypes.string,
  //   [popcornConstants.CALL_NOTIFY_ADDRESS]: PropTypes.string,
  //   [popcornConstants.ROTATION]: PropTypes.number,
  //   [popcornConstants.CORNER_RADIUS]: PropTypes.bool,
  // }),
  // onChange: PropTypes.func.isRequired,
  // handleClose: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    [popcornConstants.START]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.number.isRequired,
    }),
    [popcornConstants.END]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.number,
    }),
    [popcornConstants.SRC]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.string,
    }),
    [popcornConstants.TITLE]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.string,
    }),
    // [popcornConstants.LINKSRC]: PropTypes.shape({
    //   type: PropTypes.string.isRequired,
    //   label: PropTypes.string.isRequired,
    //   default: PropTypes.string.isRequired,
    // }),
    // [popcornConstants.CALL_NOTIFY_ADDRESS]: PropTypes.shape({
    //   type: PropTypes.string.isRequired,
    //   label: PropTypes.string.isRequired,
    //   default: PropTypes.string.isRequired,
    // }),
    // [popcornConstants.ROTATION]: PropTypes.shape({
    //   type: PropTypes.string.isRequired,
    //   label: PropTypes.string.isRequired,
    //   default: PropTypes.number.isRequired,
    // }),
    // [popcornConstants.CORNER_RADIUS]: PropTypes.shape({
    //   type: PropTypes.string.isRequired,
    //   label: PropTypes.string.isRequired,
    //   default: PropTypes.bool.isRequired,
    // }),
  }),
};

export default Basic;
