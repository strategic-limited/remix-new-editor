import { observable, action } from 'mobx';

import SocialCampaignModal from '../../components/common/produce/campaign/SocialCampaign';
import EmailCampaingModal from '../../components/common/produce/campaign/EmailCampaign';

export const SOCIAL_CAMPAIGN_MODAL = 'socialCampaign';
export const EMAIL_CAMPAIGN_MODAL = 'emailCampaign';

export default () => {
  const modalIds = observable([]);

  const modals = [
    {
      id: SOCIAL_CAMPAIGN_MODAL,
      className: `${SOCIAL_CAMPAIGN_MODAL}-modal`,
      renderer: SocialCampaignModal,
      title: 'Social Campaigns',
    },
    {
      id: EMAIL_CAMPAIGN_MODAL,
      className: `${EMAIL_CAMPAIGN_MODAL}-modal`,
      renderer: EmailCampaingModal,
      title: 'Email Campaigns',
    },
  ];

  const openModal = action ((modalId) => {
    if (!modalId) return;
    if (!modalIds.includes(modalId)) {
      modalIds.push(modalId);
    }
  });

  const closeModal = action ((modalId) => {
    if (!modalId) return;
    modalIds.remove(modalId);
  });

  return {
    modalIds,
    modals,
    openModal,
    closeModal
  };
};
