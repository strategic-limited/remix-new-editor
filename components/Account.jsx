import React, { useEffect, useMemo, useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import { useRouter } from 'next/router';

import useUserStore from './hooks/useUserStore';

import AccountAvatar from './common/account/AccountAvatar';
import AccountField from './common/account/AccountField';
import AccountPasswordField from './common/account/AccountPasswordField';

import { showError, showSuccess } from '../lib/services/alertService';

import generalIcon from '../public/static/svgImages/account/general-icon.svg';
import passwordIcon from '../public/static/svgImages/account/password-icon.svg';
import apiKeyIcon from '../public/static/svgImages/account/api-key-icon.svg';

const TABS = {
  GENERAL: { label: 'General', icon: generalIcon, url: 'general' },
  PASSWORD: { label: 'Password', icon: passwordIcon, url: 'password' },
  KEYS: { label: 'Api key', icon: apiKeyIcon, url: 'api-keys' },
};

const Account = observer(() => {
  const router = useRouter();
  const userStore = useUserStore();
  const {
    firstName,
    apiKey,
    externalApiKey,
    photo,
    setApiKey,
    setExternalApiKey,
    updateUser,
    hasPermissions,
  } = userStore;

  const [activeTab, setActiveTab] = useState(TABS.GENERAL.url);
  const userData = useMemo(() => userStore.accountDataArray,
    [userStore?.accountDataArray]);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    if (router.query.tab) {
      const isTabExist = Object.keys(TABS).find((key) => TABS[key].url === router.query.tab);
      setActiveTab(isTabExist ? router.query.tab : TABS.GENERAL.url);
    }
  }, []);

  useEffect(() => {
    router.push({
      query: { tab: activeTab },
    });

    if (activeTab === TABS.KEYS.url) {
      setApiKey();
      setExternalApiKey();
    }

    if (activeTab === TABS.GENERAL.url) {
      setUserName(userData.USERNAME.input);
    }
  }, [activeTab]);

  const onUploadImage = async ({ target }) => {
    if (target) {
      try {
        const response = await updateUser({ photoUrl: target });
        if (response) {
          showSuccess('User avatar is successfully uploaded!');
        }
      } catch (e) {
        showError(e);
        throw e;
      }
    }
  };

  const onChangePassword = async (password, currentPassword) => {
    try {
      const response = await userStore.changePassword(password, currentPassword);
      if (response) {
        showSuccess('Password is successfully changed!');
      }
    } catch (e) {
      console.error(e);
      showError(e);
    }
  };

  const onUsernameChange = ({ target }) => {
    setUserName(target.value);
  };

  const onUsernameSave = async () => {
    if (userName && userName !== '') {
      try {
        const response = await updateUser({ fullName: userName });
        if (response.statusCode === 200) {
          showSuccess('Username is successfully changed!');
        } else {
          showError(`Error: ${response.statusCode}`);
        }
      } catch (e) {
        console.error(e);
        showError(e);
      }
    }
  };

  const currentPage = useMemo(() => {
    switch (activeTab) {
      case TABS.GENERAL.url: {
        return (
          <>
            <AccountField
              item={userData.USERNAME}
              value={userName}
              hasPermissions={hasPermissions}
              onChange={onUsernameChange}
              maxSymbols={24}
              variableField
            />
            <AccountField
              item={userData.EMAIL}
              hasPermissions={hasPermissions}
            />
          </>
        );
      }
      case TABS.PASSWORD.url: {
        return <AccountPasswordField updatePassword={onChangePassword} />;
      }
      case TABS.KEYS.url: {
        return (
          <>
            <AccountField
              item={userData.API_KEY}
              hasPermissions={hasPermissions}
            />
            <AccountField
              item={userData.EXTERNAL_API_KEY}
              hasPermissions={hasPermissions}
            />
          </>
        );
      }
      default: return (
        <>
          <AccountField
            item={userData.USERNAME}
            value={userName}
            hasPermissions={hasPermissions}
            onChange={onUsernameChange}
            maxSymbols={24}
            variableField
          />
          <AccountField
            item={userData.EMAIL}
            hasPermissions={hasPermissions}
          />
        </>
      );
    }
  }, [userData.USERNAME, activeTab, apiKey, externalApiKey]);

  return (
    <div className={classnames('user-panel', { 'background-dark-theme': hasPermissions })}>
      <div className="user-panel__first-level">
        <AccountAvatar
          photo={photo}
          onUploadImage={onUploadImage}
          hasPermissions={hasPermissions}
        />
        <div className="user-panel__first-level__buttons">
          {Object.keys(TABS).map((key) => (
            <button
              key={`tab-${key}`}
              className={classnames({ 'tabs-white-theme': !hasPermissions, active: activeTab === TABS[key].url })}
              onClick={() => setActiveTab(TABS[key].url)}
            >
              {TABS[key].label}
              <SVGInline
                className="user-panel__first-level__buttons__tab-icon"
                svg={TABS[key].icon}
              />
            </button>
          ))}
        </div>
      </div>
      <div className="user-panel__second-level">
        <div className="user-panel__info-panel">
          <span className={classnames('user-panel__info-panel-username', { 'label-dark-theme': hasPermissions })}>
            {`Hi ${firstName}`}
          </span>
        </div>
        <div className={classnames('user-panel__data', { 'fields-dark-theme': hasPermissions })}>
          {currentPage}
        </div>
        {(activeTab !== TABS.PASSWORD.url && activeTab !== TABS.KEYS.url) && (
          <div className="user-panel__buttons-box">
            <button
              disabled={!userName || userName === ''}
              className="user-panel__buttons-box-button"
              onClick={onUsernameSave}
            >
              Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

export default Account;
