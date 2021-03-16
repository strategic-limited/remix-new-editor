import React, { useEffect, useMemo } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import Link from 'next/link';

import useUserStore from './hooks/useUserStore';

import AccountAvatar from './common/account/AccountAvatar';
import AccountField from './common/account/AccountField';
import AccountPasswordField from './common/account/AccountPasswordField';

const Account = observer(() => {
  const userStore = useUserStore();
  const {
    firstName,
    photo,
    setApiKey,
    hasPermissions,
  } = userStore;

  const userData = useMemo(() => userStore.accountDataArray,
    [userStore?.accountDataArray]);

  useEffect(() => {
    setApiKey();
  }, []);

  const onUploadImage = ({ target }) => {
    if (target) {
      // TODO: Create upload user image in backend
    }
  };

  const onChangePassword = (password, currentPassword) => {
    try {
      userStore.changePassword(password, currentPassword);
    } catch (e) {
      console.error(e);
    }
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
          <span className={classnames('user-panel__info-panel-username', { 'label-dark-theme': hasPermissions })}>
            {`Hi ${firstName}`}
          </span>
        </div>
        <div className={classnames('user-panel__data', { 'fields-dark-theme': hasPermissions })}>
          <AccountPasswordField newPasswordValue={onChangePassword} />
          {userData && userData.map((item) => (
            <AccountField
              item={item}
              hasPermissions={hasPermissions}
            />
          ))}
        </div>
        <div className="user-panel__buttons-box">
          <button className="user-panel__buttons-box-button">
            <Link href="/">Save</Link>
          </button>
        </div>
      </div>
    </div>
  );
});

export default Account;
