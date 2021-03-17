import React, { useEffect, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import Overlays from './Overlays';
import Media from './Media';

import NicheScriptsModalContent from './NicheScriptsModalContent';
import HorizontalStepper from '../../form/HorizontalStepper';
import useMultiselectTemplateStore from '../../hooks/useMultiselectTemplateStore';

const ModalContent = observer(({ setHeaderProps }) => {
  const [activeTab, setTab] = useState(0);
  const templateStore = useMultiselectTemplateStore();
  const { toggleElement, selectedNiche, selectedOverlay, addElements } = templateStore;

  const onSelect = React.useCallback((entity, item) => toggleElement(entity, item), []);

  const steps = React.useMemo(() => [
    { label: 'Video', content: <Media onSelect={onSelect} /> },
    { label: 'Script', content: <NicheScriptsModalContent onSelect={onSelect} activeElement={selectedNiche} /> },
    { label: 'Overlay', content: <Overlays onSelect={onSelect} activeElement={selectedOverlay} /> },
    { label: 'Preview', content: <div>Preview</div> },
  ], [selectedNiche, selectedOverlay]);

  const Content = useMemo(() => steps[activeTab].content, [activeTab]);

  useEffect(() => {
    setHeaderProps({ setTab });
  }, []);

  useEffect(() => {
    setHeaderProps({ activeTab });
  }, [activeTab]);

  return (
    <>
      <button onClick={addElements}> Add to timeline</button>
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
