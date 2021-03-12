import React, { useEffect, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import Overlays from './steps/Overlays';

import MediaTemplate from './template-generator-contents/MediaTemplate';

// todo add after implementing
import NicheScriptsModalContent from './NicheScriptsModalContent';
import HorizontalStepper from '../../form/HorizontalStepper';

const steps = [
  { label: 'Video', content: <MediaTemplate />},
  { label: 'Script', content: <NicheScriptsModalContent /> },
  { label: 'Overlay', content: <Overlays /> },
  { label: 'Preview', content: <div>Preview</div> },
];

const ModalContent = observer(({ setHeaderProps }) => {
  const [activeTab, setTab] = useState(0);

  const Content = useMemo(() => steps[activeTab].content, [activeTab]);

  useEffect(() => {
    setHeaderProps({ setTab });
  }, []);

  useEffect(() => {
    setHeaderProps({ activeTab });
  }, [activeTab]);

  return (
    <>
      <HorizontalStepper steps={steps} activeStep={activeTab} />
      <div className="generator-body">
        {Content}
        <div className="gradient" />
      </div>
    </>
  );
});

ModalContent.propTypes = {
  setHeaderProps: PropTypes.func.isRequired,
};

export default ModalContent;
