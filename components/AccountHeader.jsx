import React from 'react';
import SVGInline from 'react-svg-inline';
import Link from 'next/link';

import Menu from './common/Menu';
import UserBox from './common/user/UserBox';

import { USER_MENU_ITEMS } from '../lib/constants/ui';
import useCommonStore from './hooks/useCommonStore';

import logoIcon from '../public/static/svgImages/header/logo-2.svg';

const AccountHeader = () => {
  const common = useCommonStore();

  console.log(common);
  return (
    <nav className="navigation-panel">
      <div className="navigation-first-level">
        <Link href="/">
          <SVGInline
            className="account-navigation-logo"
            svg={logoIcon}
          />
        </Link>
        <Menu
          toggleElement={<UserBox />}
          items={USER_MENU_ITEMS(common)}
          className="user-bar flex-center"
          needEndIcon
        />
      </div>
      <div className="navigation-settings-title">My Account Settings</div>
    </nav>
  );
};

export default AccountHeader;
