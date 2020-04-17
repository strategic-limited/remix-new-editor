import React  from 'react';
import FieldBuilder from '../../../form/FieldBuilder';

import PropTypes from '../../../../lib/PropTypes';

const Basic = ({ values, fields, onChange }) => {
  return (
    <div>
      {
        fields && Object.keys(fields).map(key => {
          if (key === 'target') {
            return null;
          } else {
            const value = values[key] ? values[key] : fields[key].default;
            return (
              <FieldBuilder
                label={fields[key].label}
                type={fields[key].type}
                value={value}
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

Basic.propTypes = {
  values: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
    linkUrl: PropTypes.string,
    title: PropTypes.string,
    rotation: PropTypes.number,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    start: PropTypes.object,
    end: PropTypes.object,
    linkUrl: PropTypes.object,
    title: PropTypes.object,
    rotation: PropTypes.object,
  }),
};

export default Basic;
