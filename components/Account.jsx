import React, { useEffect, useMemo, useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import Link from 'next/link';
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
    hasPermissions,
  } = userStore;

  const [activeTab, setActiveTab] = useState(TABS.GENERAL.url);

  const userData = useMemo(() => userStore.accountDataArray,
    [userStore?.accountDataArray]);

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
  }, [activeTab]);

  const onUploadImage = ({ target }) => {
    if (target) {
      // TODO: Create upload user image in backend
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

  const currentPage = useMemo(() => {
    switch (activeTab) {
      case TABS.GENERAL.url: {
        return (
          <>
            <AccountField
              item={userData.USERNAME}
              hasPermissions={hasPermissions}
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
      default: break;
    }
  }, [activeTab, apiKey, externalApiKey]);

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
        {activeTab !== TABS.PASSWORD.url && (
          <div className="user-panel__buttons-box">
            <button className="user-panel__buttons-box-button">
              <Link href="/">Save</Link>
            </button>
          </div>
        )}
      </div>
    </div>
  );
});

export default Account;
