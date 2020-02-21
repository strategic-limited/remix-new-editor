import { observable, action } from 'mobx';

import SocialCampaignModal from '../../components/common/produce/campaign/SocialCampaign';
import EmailCampaingModal from '../../components/common/produce/campaign/EmailCampaign';

export const SOCIAL_CAMPAIGN_MODAL = 'social-campaign';
export const EMAIL_CAMPAIGN_MODAL = 'email-campaign';

export default (/* { request  } */) => {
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

  const openModal = (modalId) => {
    if (!modalId) return;
    if (!modalIds.includes(modalId)) {
      modalIds.push(modalId);
    }
  };

  const closeModal = (modalId) => {
    if (!modalId) return;
    modalIds.remove(modalId);
  };

  return {
    modalIds,
    modals,
    openModalWindow: action(openModal),
    closeModalWindow: action(closeModal),
  };
};
