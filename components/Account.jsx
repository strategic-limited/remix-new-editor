import React, { useEffect, useState, useMemo } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import useUserStore from './hooks/useUserStore';

import AccountAvatar from './common/account/AccountAvatar';
import AccountField from './common/account/AccountField';


const Account = observer(() => {
  const userStore = useUserStore();
  const {
    firstName,
    photo,
    setApiKey,
    hasPermissions,
  } = userStore;

  const [isOpenChangePassword, setOpenChangePassword] = useState(false);
  const [newPassword, setNewPassword] = useState();

  const userData = useMemo(() => userStore.accountDataArray,
    [userStore.accountDataArray]);

  useEffect(() => {
    setApiKey();
  }, []);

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
        <AccountAvatar
          photo={photo}
          onUploadImage={onUploadImage}
          hasPermissions={hasPermissions}
        />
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
          <div className="user-panel__data-field">
            <span className={classnames('user-panel__data-field-label', { 'label-dark-theme': hasPermissions })}>
              Password
            </span>
            {isOpenChangePassword && (
              <div className={classnames('user-panel__data-field-password', { 'field-password-dark-theme': hasPermissions })}>
                <span>New password</span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={onPasswordChange}
                  className={classnames('user-panel__data-field-input', { 'input-dark-theme': hasPermissions })}
                />
              </div>
            )}
            <button
              className="user-panel__data-field-link"
              onClick={() => setOpenChangePassword(!isOpenChangePassword)}
            >
              Change password
            </button>
          </div>
          {userData && userData.map((item) => (
            <AccountField
              item={item}
              hasPermissions={hasPermissions}
            />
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
