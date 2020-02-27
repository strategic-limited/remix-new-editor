import { observable, action } from 'mobx';

import SocialCampaignModal from '../../components/common/produce/campaign/SocialCampaign';
import EmailCampaingModal from '../../components/common/produce/campaign/EmailCampaign';
import consts from '../../lib/consts/consts';

export const { PRODUCE: { EMAIL_CAMPAIGN, SOCIAL_CAMPAIGN } } = consts;

export default () => {
  const modalIds = observable([]);

  const modals = [
    {
      id: SOCIAL_CAMPAIGN,
      className: `${SOCIAL_CAMPAIGN}-modal`,
      renderer: SocialCampaignModal,
      title: 'Social Campaigns',
    },
    {
      id: EMAIL_CAMPAIGN,
      className: `${EMAIL_CAMPAIGN}-modal`,
      renderer: EmailCampaingModal,
      title: 'Email Campaigns',
    },
  ];

  const openModal = action((modalId) => {
    if (!modalId) return;
    if (!modalIds.includes(modalId)) {
      modalIds.push(modalId);
    }
  });

  const closeModal = action((modalId) => {
    if (!modalId) return;
    modalIds.remove(modalId);
  });

  return {
    modalIds,
    modals,
    openModal,
    closeModal,
  };
};
