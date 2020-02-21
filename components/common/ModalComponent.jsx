import * as React from 'react';
import { observer } from 'mobx-react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

import useModalStore from '../hooks/useModalStore';
import EmailCampaign from "./produce/campaign/EmailCampaign";

const ModalComponent = observer(() => {
  const modalStore = useModalStore();
  const { modalIds, modals, closeModalWindow } = modalStore;

  const modalsToShow = modals.filter(m => modalIds.includes(m.id));

  return modalsToShow.map(({ id, className, title }) => {
    const close = () => closeModalWindow(id);

    return (
      <Modal key={id} isOpen toggle={close} className={className}>
        <ModalHeader toggle={close}>{title}</ModalHeader>
        <ModalBody>
         Hello world
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={close}>Cancel</Button>
        </ModalFooter>
      </Modal>
    );
  });
});

// const styles {
//
// }
export default ModalComponent;
