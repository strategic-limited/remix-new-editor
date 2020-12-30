import React, { Fragment, useMemo } from 'react';

import { START, END, POPCORN_ELEMENT_TYPES } from '../../../../lib/constants/popcorn';
import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';
import LottieEditor from '../../../common/LottieEditor';
import CombinedText from '../components/CombinedText';

const Basic = ({ values, fields, onChange, element: elementData }) => {
  const itemsLength = useMemo(() => (values.items ? values.items.length : 0), [values?.items]);

  return (
    <Fragment>
      <div className="combined-settings__time">
        <FieldBuilder
          label={fields[START].label}
          type={fields[START].type}
          value={values[START] || fields[START].default}
          name={START}
          onChange={onChange}
          className="combined-settings__time-block"
          element={elementData}
        />
        <FieldBuilder
          label={fields[END].label}
          type={fields[END].type}
          value={values[END] || fields[END].default}
          name={END}
          onChange={onChange}
          className="combined-settings__time-block"
          element={elementData}
        />
      </div>
      {itemsLength ? (
        <div className="combined-settings__animation">
          {
            values.items.map(el => {
              if (el.type === POPCORN_ELEMENT_TYPES.JSON_ANIMATION) {
                return (
                  <LottieEditor
                    showPreview={false}
                    file={el.url}
                    setColor={colors => onChange({ colors, combinedItemId: el.id })}
                    value={el.colors}
                    className="json-animation-preview"
                    key={el.id}
                  />
                );
              }
              return null;
            })
          }
        </div>
      ) : null}
      {itemsLength ? (
        values.items.map(el => {
          if (el.type === POPCORN_ELEMENT_TYPES.TEXT) {
            return (
              <CombinedText
                key={el.id}
                {...el}
                onChange={newData => onChange({ ...newData, combinedItemId: el.id })}
                combinedId={elementData.id}
              />
            );
          }
          return null;
        })
      ) : null}
    </Fragment>
  );
};

Basic.propTypes = {
  values: PropTypes.shape({
    items: PropTypes.array.isRequired,
  }).isRequired,
  element: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    popcornOptions: PropTypes.shape().isRequired,
    track: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]).isRequired,
  }).isRequired,
  fields: PropTypes.shape({
    start: PropTypes.shape({}),
    end: PropTypes.shape({}),
  }),
  onChange: PropTypes.func.isRequired,
};

export default Basic;
