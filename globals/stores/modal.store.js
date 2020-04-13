import { set, observable, action } from 'mobx';

import SocialPublisherModal from '../../components/modals/SocialPublisherModal';
import EmailCampaingModal from '../../components/modals/EmailCampaignModal';
import SaveProjectModal from '../../components/modals/SaveProjectModal';
import { SOCIAL_CAMPAIGN_MODAL, EMAIL_CAMPAIGN_MODAL, SAVE_AS_MODAL } from '../../lib/constants/modals';
import { MODAL_CONFIG } from '../../lib/constants/modals';

const modalsConfig = [
  {
    id: SOCIAL_CAMPAIGN_MODAL,
    className: `${SOCIAL_CAMPAIGN_MODAL}-modal`,
    renderer: SocialPublisherModal,
    title: 'Social Campaigns',
  },
  {
    id: EMAIL_CAMPAIGN_MODAL,
    className: `${EMAIL_CAMPAIGN_MODAL}-modal`,
    renderer: EmailCampaingModal,
    title: 'Email Campaigns',
  },
  {
    id: SAVE_AS_MODAL,
    className: `${SAVE_AS_MODAL}-modal`,
    renderer: SaveProjectModal,
    title: 'Save as',
  },
];

export default () => {
  const modalIds = observable.set([]);

  const modals = observable(MODAL_CONFIG);

  const options = observable({});

  const openModal = (modalId, modalOptions) => {
    if (modalId) {
      modalIds.add(modalId);
      if (modalOptions) {
        set(options, { ...modalOptions });
      }
    }
  };

  const closeModal = (modalId) => {
    if (modalId) {
      modalIds.delete(modalId);
      set(options, {});
    }
  };

  const updateHeader = (modalId, header) => {
    if (modalId) {
      const mutatedModalIndex = modals.findIndex(modal => modal.id === modalId);
      const originalModal = MODAL_CONFIG.find(modal => modal.id === modalId);

      modals[mutatedModalIndex].header = header || originalModal.header;
    }
  };

  return {
    modalIds,
    modals,
    openModal: action(openModal),
    closeModal: action(closeModal),
    updateHeader: action(updateHeader),
    options,
  };
};
