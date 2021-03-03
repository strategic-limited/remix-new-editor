import React, { useEffect, useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

// todo add after implementing
import NicheScriptsModalContent from './NicheScriptsModalContent';

const steps = [
  <div>Media</div>,
  <NicheScriptsModalContent />,
  <div>Overlays</div>,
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
    <div className="generator-body">
      {Content}
    </div>
  );
});

ModalContent.propTypes = {
  setHeaderProps: PropTypes.func.isRequired,
};

export default ModalContent;
