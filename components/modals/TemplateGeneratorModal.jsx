import React, { useState } from 'react';
import { observer } from 'mobx-react';

import { showSuccess } from '../../lib/services/alertService';
import { InitialModalContent, MediaModalContent, NicheScriptsModalContent } from './TemplateGenerator';

const modalContents = {
  INITIAL: 'INITIAL',
  MEDIA: 'MEDIA',
  NICHE_SCRIPTS: 'NICHE_SCRIPTS',
};

const TemplateGeneratorModal = observer(({ handleClose, setHeader }) => {
  const [content, setContent] = useState(modalContents.INITIAL);
  const [chosenVideo, setChosenVideo] = useState({});
  const [nicheScript, setNicheScript] = useState({});

  const finish = (script) => {
    setNicheScript(script);
    showSuccess(`Video ${chosenVideo.title} and script ${script.title} were chosen`);
    setTimeout(handleClose, 500);
  };

  const getComponent = () => {
    switch (content) {
      case modalContents.INITIAL:
        return (
          <InitialModalContent
            accept={() => setContent(modalContents.MEDIA)}
            decline={handleClose}
          />
        );
      case modalContents.MEDIA:
        return (
          <MediaModalContent
            useVideo={(video) => {
              setContent(modalContents.NICHE_SCRIPTS);
              setChosenVideo(video);
            }}
            setHeader={setHeader}
          />
        );
      case modalContents.NICHE_SCRIPTS:
        return (
          <NicheScriptsModalContent
            onSelect={(script) => finish(script)}
            setHeader={setHeader}
          />
        );
      default:
        throw new Error(`Unsupported modal content type ${content}`);
    }
  };

  return (
    <div className="template-generator-modal">
      {getComponent()}
    </div>
  );
});

export default TemplateGeneratorModal;
