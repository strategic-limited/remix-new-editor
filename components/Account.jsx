import React, { useEffect, useState, useRef } from 'react';
import SVGInline from 'react-svg-inline';
import useUserStore from './hooks/useUserStore';
import uploadAvatarIcon from '../public/static/svgImages/common/upload-avatar-icon.svg';
import useProjectStore from './hooks/useProjectStore';

const Account = () => {
  const userStore = useUserStore();
  const projectStore = useProjectStore();

  const { firstName, photo, setApiKey, changeApiKey } = userStore;
  const { accountDataArray } = projectStore;

  const [apiKey, sApiKey] = useState();
  const [isOpenChangePassword, setOpenChangePassword] = useState(false);
  const [newPassword, setNewPassword] = useState();

  const inputRef = useRef();

  useEffect(() => {
    setApiKey().then((result) => {
      sApiKey(result);
    });
  }, []);

  const onClickField = (type) => {
    switch (type) {
      case 'api-key':
        changeApiKey();
        break;
      case 'password':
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

  return (
    <div className="user-panel">
      <div className="user-panel__first-level">
        <div className="user-panel__avatar">
          {photo ? (
            <img src={photo} className="user-panel__avatar-custom" alt="user-avatar" />
          ) : (
            <label htmlFor="upload-file" className="user-panel__avatar-custom">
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
            <input ref={inputRef} type="file" />
          </div>
        </div>
      </div>
      <div className="user-panel__second-level">
        <div className="info-panel">
          <span className="custom-username">{`Hi ${firstName}`}</span>
        </div>
        <div className="user-panel__data">
          {accountDataArray && accountDataArray.map((item) => (
            <div className="user-panel__data-field">
              <span className="user-panel__data-field-label">{item.label}</span>
              <>
                {!item.isPassword ? (
                  <input
                    type="text"
                    value={item.input ? item.input : item.label === 'API Key' && apiKey}
                    readOnly
                    className="user-panel__data-field-input"
                  />
                ) : (
                  <>
                    {isOpenChangePassword && (
                      <div className="user-panel__data-field-password">
                        <span>New password</span>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={onPasswordChange}
                          className="user-panel__data-field-input"
                        />
                      </div>
                    )}
                  </>
                )}
                <a href="#" className="user-panel__data-field-link" onClick={() => onClickField(item.type)}>
                  {item.link}
                </a>
              </>
            </div>
          ))}
        </div>
        <div className="user-panel__buttons-box">
          <button className="user-panel__buttons-box-button">Save</button>
        </div>
      </div>
    </div>
  );
};

export default Account;
