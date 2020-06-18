import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import classnames from 'classnames';

import mediaConstants from '../../lib/constants/media';
import PropTypes from '../../lib/PropTypes';

import useMediaStore from '../hooks/useMediaStore';
import { ENTER_KEY } from '../../lib/constants/keyCodes';

const regExp = /((https|http|www)?:\/\/.*\.(?:png|jpg|jpeg|bmp|svg))/;

const DropButton = (
  {
    accept,
    onDrop,
    type,
    isDisabled,
    onEnter,
    className,
    needSaveAsset,
  }) => {
  const { mediaTypeDetector } = useMediaStore();
  const [currentValue, setCurrentValue] = useState('');

  const { getInputProps, getRootProps } = useDropzone({
    accept: accept && accept.length ? accept : mediaConstants.ACCEPTED_MEDIA_TYPES,
    onDrop,
    disabled: false,
    noClick: true,
    noKeyboard: true,
  });

  const onChange = ({ target: { value: v } }) => {
    setCurrentValue(v);
  };

  const onKeyPress = (e) => {
    if (e.which === ENTER_KEY) {
      e.preventDefault();
      // onEnter(currentValue);
      let checkedUrl;
      try {
        checkedUrl = new URL(currentValue, `${window.location.protocol}//`);
      } catch (e) {
        return console.error(e);
      }
      if (!checkedUrl.protocol) {
        setCurrentValue(`${window.location.protocol}//${currentValue}`);
      }
    }
  };

  React.useEffect(() => {
    mediaTypeDetector.checkUrl(currentValue);
  }, [currentValue]);


  return (
    <div className="container-textarea">
      <input {...getRootProps()} className="text-input" value={currentValue} onKeyPress={onKeyPress} onChange={onChange} />
      <input {...getInputProps()} disabled={isDisabled} multiple={false} />
    </div>
  );
};

DropButton.propTypes = {
  onDrop: PropTypes.func.isRequired,
  onEnter: PropTypes.func.isRequired,
  type: PropTypes.string.isRequired,
  startUpload: PropTypes.func,
  endUpload: PropTypes.func,
  isDisabled: PropTypes.bool,
  multiple: PropTypes.bool,
  className: PropTypes.string,
  needSaveAsset: PropTypes.bool,
  accept: PropTypes.arrayOf(PropTypes.string),
};

DropButton.defaultProps = {
  isDisabled: false,
  multiple: true,
  needSaveAsset: true,
};

export default DropButton;
