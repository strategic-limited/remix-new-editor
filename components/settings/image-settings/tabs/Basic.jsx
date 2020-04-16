import React, { useState } from 'react';
import FieldBuilder from "../../../form/FieldBuilder";

// import PropTypes from '../../../../lib/PropTypes';
// import FieldBuilder from '../../../form/FieldBuilder';

const Basic = ({ values, fields, onChange }) => {
  console.log(fields);
  return (
    <div>
      {
        fields && Object.keys(fields).map(key => {
          if (key === 'target') {
            return null;
          } else {
            return (
              <FieldBuilder
                label={fields[key].label}
                type={fields[key].type}
                value={values[key]}
                key={key}
                name={key}
                onChange={onChange}
              />
            );
          }

        })
      }
    </div>
  );
};

// Basic.propTypes = {
//   values: PropTypes.shape({
//     start: PropTypes.number,
//     end: PropTypes.number,
//     text: PropTypes.string,
//     linkUrl: PropTypes.string,
//     callNotifyAddress: PropTypes.string,
//     rotation: PropTypes.number,
//   }),
//   onChange: PropTypes.func.isRequired,
//   fields: PropTypes.shape({
//     start: PropTypes.number,
//     end: PropTypes.number,
//     text: PropTypes.string,
//     linkTarget: PropTypes.arrayOf(PropTypes.string),
//     linkUrl: PropTypes.string,
//     callNotifyAddress: PropTypes.string,
//     rotation: PropTypes.number,
//   }),
// };

export default Basic;
