import React, { useEffect, useState, useMemo } from 'react';
import { observer } from 'mobx-react';
import SVGInline from 'react-svg-inline';
import classnames from 'classnames';

import useUserStore from './hooks/useUserStore';

import { IMAGE_FORMATS } from '../lib/constants/media';
import { USER_ACCOUNT_FIELDS } from '../lib/constants/ui';

import uploadAvatarIcon from '../public/static/svgImages/common/upload-avatar-icon.svg';

const { PASSWORD, API_KEY } = USER_ACCOUNT_FIELDS;

const Account = observer(() => {
  const userStore = useUserStore();
  const {
    firstName,
    photo,
    setApiKey,
    changeApiKey,
    hasPermissions,
  } = userStore;

  const [isOpenChangePassword, setOpenChangePassword] = useState(false);
  const [newPassword, setNewPassword] = useState();

  const userData = useMemo(() => userStore.accountDataArray,
    [userStore.accountDataArray]);

  useEffect(() => {
    setApiKey();
  }, []);

  const onClickField = (type) => {
    switch (type) {
      case API_KEY:
        changeApiKey();
        break;
      case PASSWORD:
        setOpenChangePassword(!isOpenChangePassword);
        break;
      default: break;
    }
  };

  const onPasswordChange = ({ target }) => {
    const { value } = target;
    if (value) {
      setNewPassword(value);
    }
  };

  const onUploadImage = ({ target }) => {
    if (target) {
      // TODO: Create upload user image in backend
    }
  };

  const onSavePassword = () => {
    // TODO: Create change password method in backend
  };

  return (
    <div className={classnames('user-panel', { 'background-dark-theme': hasPermissions })}>
      <div className="user-panel__first-level">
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
      </div>
      <div className="user-panel__second-level">
        <div className="user-panel__info-panel">
          <span
            className={classnames('user-panel__info-panel-username', { 'label-dark-theme': hasPermissions })}
          >
            {`Hi ${firstName}`}
          </span>
        </div>
        <div className="user-panel__data">
          {userData && userData.map((item) => (
            <div key={`field-${item.label}`} className="user-panel__data-field">
              <span
                className={classnames('user-panel__data-field-label', { 'label-dark-theme': hasPermissions })}
              >
                {item.label}
              </span>
              <>
                {!item.isPassword ? (
                  <input
                    type="text"
                    value={item.input}
                    readOnly
                    className={classnames('user-panel__data-field-input', { 'input-dark-theme': hasPermissions })}
                  />
                ) : (
                  <>
                    {isOpenChangePassword && (
                      <div
                        className={classnames('user-panel__data-field-password', { 'field-password-dark-theme': hasPermissions })}
                      >
                        <span>New password</span>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={onPasswordChange}
                          className={classnames('user-panel__data-field-input', { 'input-dark-theme': hasPermissions })}
                        />
                      </div>
                    )}
                  </>
                )}
                <button
                  className="user-panel__data-field-link"
                  onClick={() => onClickField(item.type)}
                >
                  {item.link}
                </button>
              </>
            </div>
          ))}
        </div>
        <div className="user-panel__buttons-box">
          {isOpenChangePassword && (
            <button onClick={onSavePassword} className="user-panel__buttons-box-button">Save password</button>
          )}
        </div>
      </div>
    </div>
  );
});

export default Account;
