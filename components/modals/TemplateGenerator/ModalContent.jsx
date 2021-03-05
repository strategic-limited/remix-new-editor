import React, { useEffect, useState, useMemo, useRef } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import Overlays from './steps/Overlays';

import MediaTemplate from './template-generator-contents/MediaTemplate';
import { LIBRARY_KEYS, LIBRARY_TABS } from '../../../lib/constants/library';

// todo add after implementing
import NicheScriptsModalContent from './NicheScriptsModalContent';

const steps = [
  MediaTemplate,
  <NicheScriptsModalContent />,
  <Overlays />,
  <div>Preview</div>,
];

const ModalContent = observer(({ setHeaderProps }) => {
  const [activeTab, setTab] = useState(0);

  const keyRef = useRef();

  const [activeBtn, setActiveBtn] = useState(LIBRARY_KEYS.PEXELS);

  const Content = useMemo(() => steps[activeTab], [activeTab]);

  useEffect(() => {
    setHeaderProps({ setTab });
  }, []);

  useEffect(() => {
    setHeaderProps({ activeTab });
  }, [activeTab]);

  // const itemsWithSelect = React.useMemo(() => {
  //   // todo: need to filter items when we will have a collection for select
  // }, [items]);

  return (
    <div className="library-body generator-body">
      <div className="template__row template__row-first">
        <Content
          keyRef={keyRef}
          // items={itemsWithSelect}
          onToggleSelect={() => {
          }}
          onSelect={() => {
          }}
          activeTab={activeTab}
          activeBtn={activeBtn}
          setActiveBtn={setActiveBtn}
          type={LIBRARY_TABS.VIDEO}
          onDelete={() => {
          }}
          isDisableUpload
        />
      </div>
    </div>
  );
});

ModalContent.propTypes = {
  setHeaderProps: PropTypes.func.isRequired,
};

export default ModalContent;
