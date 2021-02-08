import React from 'react';

import MenuAppBar from './MenuAppBar';

import PropTypes from '../lib/PropTypes';

function Header({ whiteLabelManager }) {
  return (
    <header className="menu-app-bar">
      <MenuAppBar whiteLabelManager={whiteLabelManager} />
      {/* Facebook Text_Videoremix pixel Code */}
      <script dangerouslySetInnerHTML={{
        __html: `
                    if(document.querySelector('#save_btn')){
                    document.querySelector('#save_btn').addEventListener('click', function(){
                      fbq('track', 'click', {action: "saved", time: new Date().toDateString()});
                    })
                    }
                    `,
      }}
      />
      {/* End Facebook Test_Videoremix Pixel Code */}
    </header>
  );
}

Header.propTypes = {
  whiteLabelManager: PropTypes.shape({}),
};

export default Header;
