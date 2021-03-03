import React, { useEffect, useState, useMemo, useRef } from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import SearchIcon from '@material-ui/icons/Search';
import MediaTemplate from './template-generator-contents/MediaTemplate';
import { LIBRARY_KEYS, LIBRARY_TABS, tabItems } from '../../../lib/constants/library';
import useMediaStore from '../../hooks/useMediaStore';
import ProviderList from '../../common/library/ProviderList';
import HorizontalStepper from '../../form/HorizontalStepper';

// todo add after implementing
// import NicheScriptsModalContent from './NicheScriptsModalContent';

const steps = [
  MediaTemplate,
  <div>Niche Scripts</div>,
  <div>Overlays</div>,
  <div>Preview</div>,
];

const ModalContent = observer(({ setHeaderProps }) => {
  const [activeTab, setTab] = useState(0);

  const keyRef = useRef();
  const inputRef = useRef();

  const [activeBtn, setActiveBtn] = useState(LIBRARY_KEYS.PEXELS);
  const [query, setQuery] = useState('');

  const {
    videoTemplateProvidersInfo,
  } = useMediaStore();

  const Content = useMemo(() => steps[activeTab], [activeTab]);

  useEffect(() => {
    setHeaderProps({ setTab });
  }, []);

  useEffect(() => {
    setHeaderProps({ activeTab });
  }, [activeTab]);

  const handleButtonClick = React.useCallback(async (element) => {
    setActiveBtn(element);
  }, [activeBtn]);

  const renderSidebar = React.useCallback(() => (
    <ProviderList
      activeItem={activeBtn}
      title={Object.keys(tabItems).length ? tabItems.VIDEO.find : ''}
      handleButtonClick={handleButtonClick}
      list={videoTemplateProvidersInfo}
    />
  ), [activeTab, activeBtn, videoTemplateProvidersInfo]);

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      // bulkDeleteItems(null, query);
    }
  };

  // const itemsWithSelect = React.useMemo(() => {
  //   // todo: need to filter items when we will have a collection for select
  // }, [items]);

  return (
    <div className="library-body generator-body">
      <div className="template__row template__row-first">
        <div className="library__block template__block">
          <div>
            <span>Find Free videos</span>
            {renderSidebar()}
          </div>
          {/* TODO: change into another Search (<SearchInput />) component */}
          <>
            <div className="library__search-box__container">
              <div className="library__search-box template__search-box">
                <input
                  className="library__search"
                  type="text"
                  value={query}
                  ref={inputRef}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleSearch}
                  placeholder="search ..."
                />
                <div className="library__search-icon-box">
                  <SearchIcon />
                </div>
              </div>
              <button
                className={classnames('btn-add')}
                onClick={() => {}}
              >
                Add to timeline
              </button>
            </div>
            <HorizontalStepper steps={['Video', 'Script', 'Overlay']} />
          </>
        </div>
        <Content
          keyRef={keyRef}
          // items={itemsWithSelect}
          onToggleSelect={() => {}}
          onSelect={() => {}}
          activeBtn={activeBtn}
          setActiveBtn={setActiveBtn}
          type={LIBRARY_TABS.VIDEO}
          onDelete={() => {}}
          isDisableUpload
          query={query}
        />
      </div>
    </div>
  );
});

ModalContent.propTypes = {
  setHeaderProps: PropTypes.func.isRequired,
};

export default ModalContent;
