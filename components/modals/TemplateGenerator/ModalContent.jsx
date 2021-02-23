import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

// todo add after implementing
// import NicheScriptsModalContent from './NicheScriptsModalContent';

const steps = [
  <div>Media</div>,
  <div>Niche Scripts</div>,
  <div>Overlays</div>];

const ModalContent = observer(({ setHeaderProps }) => {
  const [activeTab, setTab] = useState(0);

  const Content = React.useMemo(() => steps[activeTab], [activeTab]);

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

ModalContent.defaultProps = {
  inWindow: false,
};

export default ModalContent;
