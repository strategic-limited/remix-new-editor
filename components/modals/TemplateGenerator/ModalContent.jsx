import React, { useEffect, useState, useMemo, useRef } from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { CircleLoader } from 'react-spinners';
import { observer } from 'mobx-react';

import SearchIcon from '@material-ui/icons/Search';
import MediaTemplate from './template-generator-contents/MediaTemplate';
import { LIBRARY_KEYS, LIBRARY_TABS, perPage, tabItems } from '../../../lib/constants/library';
import useMediaStore from '../../hooks/useMediaStore';
import useMultiSelectStore from '../../hooks/useMultiSelectStore';
import { showError } from '../../../lib/services/alertService';
import ProviderList from '../../common/library/ProviderList';
import HorizontalStepper from '../../form/HorizontalStepper';
import { LOADING_COLOR } from '../../../lib/constants/ui';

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

  const [query, setQuery] = useState('');
  const [pageNumber, setPageNumber] = useState(1);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [activeBtn, setActiveBtn] = useState(LIBRARY_KEYS.PEXELS);
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [uploadedItems, setUploadedItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isViewedValidationBlock, setIsViewedValidationBlock] = useState(true);

  const multiSelectStore = useMultiSelectStore();
  const {
    videoTemplateProvidersInfo,
    getAssets,
    libraryItemsForDelete,
    deleteAsset,
  } = useMediaStore();

  const {
    emptyCollections,
  } = multiSelectStore;

  const Content = useMemo(() => steps[activeTab], [activeTab]);

  useEffect(() => {
    setHeaderProps({ setTab });
  }, []);

  useEffect(() => {
    setHeaderProps({ activeTab });
  }, [activeTab]);

  const handleButtonClick = React.useCallback(async (element) => {
    if (!isLoading) {
      setActiveBtn(element);
    }
  }, [isLoading]);

  const renderSidebar = React.useCallback(() => (
    <ProviderList
      activeItem={activeBtn}
      title={Object.keys(tabItems).length ? tabItems.VIDEO.find : ''}
      handleButtonClick={handleButtonClick}
      list={videoTemplateProvidersInfo}
    />
  ), [activeTab, activeBtn, videoTemplateProvidersInfo, isLoading]);

  const bulkDeleteItems = (unmount, searchText) => {
    deleteAsset()
      .then(() => {
        if (!unmount) {
          setItems([]);
        }
      })
      .then(() => {
        if (!unmount) {
          fetchItems({ source: activeBtn, queryStr: searchText });
        }
      })
      .catch(e => showError(`Error while deleting items, ${e.message}`));
  };

  useEffect(() => {
    if (libraryItemsForDelete.length) {
      bulkDeleteItems();
    } else {
      fetchItems({ source: activeBtn });
    }
  }, [activeBtn]);

  const fetchItems = async ({ source = activeBtn, queryStr = query || '', isScrolling = false }) => {
    let currentPage = 0;
    let uploaded = [];

    if (isLoading) {
      return;
    }

    setIsLoading(true);

    if (!isScrolling) {
      setIsInitialLoading(true);
      setPageNumber(1);
      setUploadedItems([]);
      currentPage = 1;
      uploaded = [];
    } else {
      currentPage = pageNumber + 1;
      setPageNumber(pageNumber + 1);
      uploaded = uploadedItems;
    }
    if (!videoTemplateProvidersInfo[source]) {
      source = LIBRARY_KEYS.UPLOAD;
      setActiveBtn(source);
    }

    const filter = { _id: { $nin: uploaded } };

    try {
      const data = await getAssets({
        providerName: source,
        assetType: LIBRARY_TABS.VIDEO,
        page: currentPage,
        query: queryStr,
        filter,
      });

      if (data) {
        if (!isScrolling) {
          setItems(data);
          // Loading new items when scrolling
        } else {
          setItems([
            ...items,
            ...data,
          ]);
        }
      }

      if (!data && !isScrolling) {
        setItems([]);
      }

      if (videoTemplateProvidersInfo[activeBtn]?.apiKey) {
        setIsViewedValidationBlock(false);
      } else {
        setIsViewedValidationBlock(true);
      }

      setHasMore(data && data.length === perPage);
    } catch (e) {
      showError('An error occurred while loading items');
    } finally {
      setIsLoading(false);
      setIsInitialLoading(false);
    }
  };
  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      bulkDeleteItems(null, query);
    }
  };

  // const itemsWithSelect = React.useMemo(() => {
  //   // todo
  // }, [items]);

  return (
    <div className="library-body generator-body">
      <div className="template__row template__row-first">
        <div className="library__block template__block">
          <div>
            <span>Find Free videos</span>
            {renderSidebar()}
          </div>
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
            <HorizontalStepper />
          </>
        </div>
        {isInitialLoading ? (
          <div className="library__items">
            <CircleLoader
              size={100}
              css={{ margin: 'auto' }}
              loading
              color={LOADING_COLOR}
            />
          </div>
        )
          : (
            <Content
              keyRef={keyRef}
              items={items}
              // items={itemsWithSelect}
              onToggleSelect={() => {}}
              hasData={emptyCollections}
              onSelect={() => {}}
              activeBtn={activeBtn}
              fetchItems={fetchItems}
              hasMore={hasMore}
              type={LIBRARY_TABS.VIDEO}
              isViewedValidationBlock={isViewedValidationBlock}
              onDelete={() => {}}
              isDisableUpload
            />
          )}
      </div>
    </div>
  );
});

ModalContent.propTypes = {
  setHeaderProps: PropTypes.func.isRequired,
};

export default ModalContent;
