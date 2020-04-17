import SocialPublisherModal from '../../components/modals/SocialPublisherModal';
import EmailCampaingModal from '../../components/modals/EmailCampaignModal';
import SettingsModal from '../../components/modals/SettingsModal';
import OptInRetargetModal from '../../components/modals/OptInRetargetModal';

export const SOCIAL_CAMPAIGN_MODAL = 'social-campaign';
export const EMAIL_CAMPAIGN_MODAL = 'email-campaign';
export const OPT_IN_RETARGET_MODAL = 'opt-in-retarget-campaign';
export const SETTINGS_MODAL = 'settings';

export const MODAL_CONFIG = [
  {
    id: SOCIAL_CAMPAIGN_MODAL,
    className: `${SOCIAL_CAMPAIGN_MODAL}-modal`,
    renderer: SocialPublisherModal,
    header: {
      tabs: [{
        label: 'SHARE',
      }],
      activeTab: 0,
      className: 'publisher-header',
    },
  },
  {
    id: EMAIL_CAMPAIGN_MODAL,
    className: `${EMAIL_CAMPAIGN_MODAL}-modal`,
    renderer: EmailCampaingModal,
    header: {
      tabs: [{
        label: 'SHARE',
      }],
      activeTab: 0,
      className: 'publisher-header',
    },
  },
  {
    id: SETTINGS_MODAL,
    className: `${SETTINGS_MODAL}-modal`,
    renderer: SettingsModal,
    header: {
      tabs: [{
        label: 'SETTINGS',
      }],
      activeTab: 0,
      className: 'settings-header',
    },
  },
  {
    id: OPT_IN_RETARGET_MODAL,
    className: `${OPT_IN_RETARGET_MODAL}-modal`,
    renderer: OptInRetargetModal,
    header: {
      tabs: [{
        label: 'SHARE',
      }],
      activeTab: 0,
      className: 'publisher-header',
    },
  },
];
