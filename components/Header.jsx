import React from 'react';

import { observer } from 'mobx-react';
import MenuAppBar from './MenuAppBar';
import useModalStore from './hooks/useModalStore';

const Header = observer(() => {
  const modalStore = useModalStore();
  const { modalIds } = modalStore;
  const isModalOpened = modalIds.size > 0;

  return (
    <header style={{ zIndex: isModalOpened ? 1003 : 1301 }} className="menu-app-bar">
      <MenuAppBar />
    </header>
  );
});

export default Header;
