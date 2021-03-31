import React, { memo } from 'react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import PropTypes from '../../../lib/PropTypes';

import { IMAGE_FORMATS } from '../../../lib/constants/media';

import uploadAvatarIcon from '../../../public/static/svgImages/common/upload-avatar-icon.svg';

const AccountAvatar = memo(({ photo, hasPermissions, onUploadImage }) => (
  <div className="user-panel__avatar">
    {photo ? (
      <img src={photo} className="user-panel__avatar-custom" alt="user-avatar" />
    ) : (
      <label
        htmlFor="upload-file"
        className={classnames('user-panel__avatar-custom', { 'avatar-dark-theme': hasPermissions })}
      >
        <SVGInline
          className="user-panel__avatar-icon"
          svg={uploadAvatarIcon}
        />
      </label>
    )}
    <div className="text-center user-panel__avatar-hint">
      <span className="user-panel__avatar-span-hint">The recommended image is 300 by 300 pixels</span>
      <label htmlFor="upload-file" className="user-panel__avatar-upload">
        Upload image
      </label>
      <input
        id="upload-file"
        onChange={onUploadImage}
        type="file"
        accept={IMAGE_FORMATS}
      />
    </div>
  </div>
));

AccountAvatar.propTypes = {
  photo: PropTypes.string.isRequired,
  hasPermissions: PropTypes.bool,
  onUploadImage: PropTypes.func.isRequired,
};

export default AccountAvatar;
