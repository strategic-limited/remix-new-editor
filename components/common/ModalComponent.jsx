import React from 'react';
import { observer } from 'mobx-react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

import useModalStore from '../hooks/useModalStore';
// eslint-disable-next-line import/no-named-as-default,import/no-named-as-default-member
import EmailCampaign from './produce/campaign/EmailCampaign';
import SocialCampaign from './produce/campaign/SocialCampaign';

const toggleComponent = {
  socialCampaign: <SocialCampaign />,
  emailCampaign: <EmailCampaign />,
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
          {toggleComponent[id]}
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={close}>Cancel</Button>
        </ModalFooter>
      </Modal>
    );
  });
});

export default ModalComponent;
