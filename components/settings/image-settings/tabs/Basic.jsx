import React, { useState } from 'react';

// import PropTypes from '../../../../lib/PropTypes';
// import FieldBuilder from '../../../form/FieldBuilder';

const Basic = () => {
  const [neddDelete, setNedd] = useState();
  console.log(neddDelete, setNedd);
  // const { values, fields, onChange } = props;
  // const [valueSelect, setValueSelect] = useState(fields.linkTarget.items[0]);

  return (
    <div>Image Settings</div>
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
