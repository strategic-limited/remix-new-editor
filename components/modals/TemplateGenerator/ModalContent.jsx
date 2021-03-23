import React, { useEffect, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import classnames from 'classnames';
import Overlays from './Overlays';
import Media from './Media';

import NicheScriptsModalContent from './NicheScriptsModalContent';
import HorizontalStepper from '../../form/HorizontalStepper';
import useMultiselectTemplateStore from '../../hooks/useMultiselectTemplateStore';
import { showError } from '../../../lib/services/alertService';

const ModalContent = observer(({ setHeaderProps, handleClose }) => {
  const [activeTab, setTab] = useState(0);
  const [isLoading, setLoading] = useState(false);
  const templateStore = useMultiselectTemplateStore();
  const {
    toggleElement,
    selectedNiche,
    selectedOverlay,
    addElements,
    selectedVideo,
    clearData,
  } = templateStore;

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

  // todo update it
  const allowedAdd = React.useMemo(() => activeTab >= 2, [activeTab]);

  const nextButton = React.useMemo(() => (allowedAdd ? 'Add to Timeline' : 'Next'), [allowedAdd]);

  const onNext = React.useCallback(async () => {
    if (allowedAdd) {
      let hasError = false;
      try {
        setLoading(true);
        await addElements();
      } catch (e) {
        hasError = true;
        showError(e.message);
      } finally {
        setLoading(false);
        clearData();
        if (!hasError) {
          handleClose();
        } else {
          setTab(0);
        }
      }
    } else {
      setTab(activeTab + 1);
    }
  }, [allowedAdd, activeTab]);

  const disabledButton = React.useMemo(() => {
    if (isLoading) {
      return true;
    }
    switch (activeTab) {
      case 0:
        return !selectedVideo.size;
      case 1:
        return !selectedNiche;
      default: {
        return !selectedVideo.size || !selectedNiche;
      }
    }
  }, [activeTab, selectedVideo.size, selectedNiche]);

  return (
    <>
      <HorizontalStepper
        steps={[{ label: 'Video' },
          { label: 'Script' },
          { label: 'Overlay' },
        ]}
        activeStep={activeTab}
      />
      <div className="generator-body">
        <button
          className={classnames('btn-add', 'next-button', { disabled: disabledButton })}
          disabled={disabledButton}
          onClick={onNext}
        >
          {nextButton}
        </button>
        {isLoading ? <div>Loading</div> : Content}
        <div className="gradient" />
      </div>
    </>
  );
});

ModalContent.propTypes = {
  setHeaderProps: PropTypes.func.isRequired,
};

export default ModalContent;
