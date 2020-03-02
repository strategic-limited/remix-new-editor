import React from 'react';
import { observer } from 'mobx-react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

import useModalStore from '../hooks/useModalStore';
import EmailCampaign from './produce/campaign/EmailCampaign';
import SocialCampaign from './produce/campaign/SocialCampaign';
import { EMAIL_CAMPAIGN, SOCIAL_CAMPAIGN } from '../../globals/stores/modal.store';

// eslint-disable-next-line react/prop-types
const toggleComponent = ({ id, ...otherProps }) => {
  switch (id) {
    case SOCIAL_CAMPAIGN:
      return <SocialCampaign options={otherProps} />;
    case EMAIL_CAMPAIGN:
      return <EmailCampaign options={otherProps} />;
    default:
      return;
  }
};

const ModalComponent = observer(() => {
  const modalStore = useModalStore();

  const { modalIds, modals, closeModal } = modalStore;

  const modalsToShow = modals.filter(modalInstance => modalIds.includes(modalInstance.id));

  return modalsToShow.map(({ id, className, title }) => {
    const close = () => closeModal(id);

    return (
      <Modal key={id} isOpen toggle={close} className={className} backdrop="static">
        <ModalHeader toggle={close}>{title}</ModalHeader>
        <ModalBody>
          {toggleComponent({ id, close })}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={close}>Cancel</Button>
        </ModalFooter>
      </Modal>
    );
  });
});

export default ModalComponent;
