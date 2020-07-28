import React, { useState } from 'react';
import lottie from 'lottie-web';

import mediaConstants from '../../../lib/constants/media';
import { POPCORN_ELEMENT_TYPES } from '../../../lib/constants/popcorn';
import { loadUrl } from '../../../lib/requestCreator';
import { DROP_BUTTON } from '../../../lib/constants/forms';

import PropTypes from '../../../lib/PropTypes';
import FieldBuilder from '../../form/FieldBuilder';

const Basic = ({ options, update, fields, onChange, ...props }) => {
  const [isDisabled, setIsDisabled] = useState(false);

  const onUploaded = async ({ url }) => {
    if (options.type === POPCORN_ELEMENT_TYPES.JSON_TRANSITION) {
      const animationData = await loadUrl(url);
      const animation = await lottie.loadAnimation({ animationData });
      const duration = animation.totalFrames / animation.animationData.fr;
      return update({ url, end: options.start + duration });
    }
    update({ url });
  };

  const handleChange = async ({ url }) => {
    if (options.type === POPCORN_ELEMENT_TYPES.JSON_TRANSITION && url) {
      const animationData = await loadUrl(url);
      const animation = await lottie.loadAnimation({ animationData });
      return onChange({
        url,
        end: options.start + (animation.totalFrames / animation.animationData.fr),
      });
    }
    onChange({ url });
  };

  const processUpload = (processFileUpload) => {
    setIsDisabled(processFileUpload);
  };

  // ToDo move dropzone to manifest.
  return (
    <div className={`inputs-${options.type}-wrapper`}>
      {fields && Object.keys(fields).map(key => {
        const { label, type, ...fieldProps } = fields[key];
        if (type === DROP_BUTTON) {
          return (
            <FieldBuilder
              {...fieldProps}
              {...props}
              type={type}
              key={key}
              accept={[mediaConstants.JSON_CONTENT_TYPE]}
              mediaType={mediaConstants.JSON_CONTENT_TYPE}
              onUploaded={onUploaded}
              startUpload={() => processUpload(true)}
              endUpload={() => processUpload(false)}
              multiple={false}
              needSaveAsset={false}
              isDisabled={isDisabled}
            />
          );
        }
        return (
          <FieldBuilder
            {...fieldProps}
            {...props}
            label={label}
            type={type}
            value={options[key]}
            key={key}
            name={key}
            disabled={isDisabled}
            onChange={handleChange}
          />
        );
      })}
    </div>
  );
};

Basic.propTypes = {
  options: PropTypes.shape({
    type: PropTypes.string,
    start: PropTypes.number,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.objectOf(
    PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string,
    }),
  ),
  update: PropTypes.func,
};

export default Basic;
