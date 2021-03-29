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

import generalIcon from '../public/static/svgImages/account/general-icon.svg';
import passwordIcon from '../public/static/svgImages/account/password-icon.svg';
import apiKeyIcon from '../public/static/svgImages/account/api-key-icon.svg';

const TABS = [
  { label: 'General', icon: generalIcon },
  { label: 'Password', icon: passwordIcon },
  { label: 'Api key', icon: apiKeyIcon },
];

const Account = observer(() => {
  const router = useRouter();
  const userStore = useUserStore();
  const {
    firstName,
    photo,
    setApiKey,
    hasPermissions,
  } = userStore;

  const [activeTab, setActiveTab] = useState(TABS[0].label);

  const userData = useMemo(() => userStore.accountDataArray,
    [userStore?.accountDataArray]);

  useEffect(() => {
    setApiKey();
    if (router.query.tab) {
      const isFind = TABS.find((item) => item.label === router.query.tab);
      setActiveTab(isFind ? router.query.tab : TABS[0].label);
    }
  }, []);

  useEffect(() => {
    router.push({
      query: { tab: activeTab },
    });
  }, [activeTab]);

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
        <div className="user-panel__first-level__buttons">
          {TABS.map((tab) => (
            <button
              className={classnames({ 'tabs-white-theme': !hasPermissions, active: activeTab === tab.label })}
              onClick={() => setActiveTab(tab.label)}
            >
              {tab.label}
              <SVGInline
                className="user-panel__first-level__buttons__tab-icon"
                svg={tab.icon}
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
          {activeTab === TABS[0].label && (
            userData && userData.slice(0, 2).map((item) => (
              <AccountField
                item={item}
                hasPermissions={hasPermissions}
              />
            ))
          )}
          {activeTab === TABS[1].label && (
            <AccountPasswordField newPasswordValue={onChangePassword} />
          )}
          {activeTab === TABS[2].label && (
            userData && userData.slice(2, 4).map((item) => (
              <AccountField
                item={item}
                hasPermissions={hasPermissions}
              />
            ))
          )}
        </div>
        {activeTab !== TABS[1].label && (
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
