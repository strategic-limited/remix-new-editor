import React, { useEffect, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import Overlays from './steps/Overlays';

import MediaTemplate from './template-generator-contents/MediaTemplate';

// todo add after implementing
import NicheScriptsModalContent from './NicheScriptsModalContent';

const steps = [
  <MediaTemplate />,
  <NicheScriptsModalContent />,
  <Overlays />,
  <div>Preview</div>,
];

const ModalContent = observer(({ setHeaderProps }) => {
  const [activeTab, setTab] = useState(0);

  const Content = useMemo(() => steps[activeTab], [activeTab]);

  useEffect(() => {
    setHeaderProps({ setTab });
  }, []);

  useEffect(() => {
    setHeaderProps({ activeTab });
  }, [activeTab]);

  return (
    <div className="library-body generator-body">
      {Content}
    </div>
  );
});

ModalContent.propTypes = {
  setHeaderProps: PropTypes.func.isRequired,
};

export default ModalContent;
