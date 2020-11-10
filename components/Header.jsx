import React from 'react';

import MenuAppBar from './MenuAppBar';

function Header(props) {
  return (
    <header className="menu-app-bar">
      <MenuAppBar {...props} />
    </header>
  );
}

export default Header;
