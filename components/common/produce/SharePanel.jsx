import React from 'react';
import { Container } from 'reactstrap';

import PropTypes from '../../../lib/PropTypes';
import EmailCampaign from "./campaign/EmailCampaign";
import SocialCampaign from "./campaign/SocialCampaign";
import {
  PopupboxManager,
  PopupboxContainer
} from 'react-popupbox';
// todo add styles


const SharePanel = ({ items }) => {
  // const [activeTab, setActiveTab] = React.useState(items[0].label);
  //
  // const activeTabItem = items.find(i => i.label === activeTab);

  const openPopupbox = () =>{
    const content = <div>Hello world</div>
    PopupboxManager.open({
      config: {
        titleBar: {
          enable: true,
          text: 'Meow!'
        },
        fadeIn: true,
        fadeInSpeed: 500
      }
    })
  }

  return (
    <Container>
        <div style={styles}>
          {items.map(({ label, action }) => (
            <button
              style={{height: '2em', marginBottom: '1em'}}
              key={label}
              onClick={() => {openPopupbox}}
              type="button"
            >
              <span className="toolbar-tab-title">{label}</span>
            </button>
          ))}
        </div>
      <PopupboxContainer />
    </Container>
  );
};
 const styles = {
   'display' : 'flex',
   'flexDirection': 'column',
   'height': '10em',
   'justifyContent': 'center'
 };

SharePanel.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string,
    label: PropTypes.string,
    icon: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({
      action: PropTypes.func,
      label: PropTypes.string,
      icon: PropTypes.string,
    })),
    renderer: PropTypes.oneOfType([
      PropTypes.shape({}),
      PropTypes.func,
    ]).isRequired,
  })).isRequired,
};

export default SharePanel;
