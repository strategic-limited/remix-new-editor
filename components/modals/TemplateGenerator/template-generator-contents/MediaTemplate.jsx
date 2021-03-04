import React, { useEffect, useState } from 'react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';
import { Waypoint } from 'react-waypoint';
import { CircleLoader } from 'react-spinners';
import PropTypes from 'prop-types';
import deselectIcon from '../../../../public/static/images/media/deselect-icon.svg';
import selectIcon from '../../../../public/static/images/media/icon-select.svg';
import { getTitle, LIBRARY_KEYS, LIBRARY_TABS, perPage, tabItems } from '../../../../lib/constants/library';
import { showError } from '../../../../lib/services/alertService';
import useMediaStore from '../../../hooks/useMediaStore';
import { LOADING_COLOR } from '../../../../lib/constants/ui';
// import { initialState, reducer } from '../../../../lib/utils/reducers/listReducer';
import HorizontalStepper from '../../../form/HorizontalStepper';
import ProviderList from '../../../common/library/ProviderList';
// import { ACTION_TYPES } from '../../../../lib/constants/reducers/listReducer';

const MediaTemplate = observer((props) => {
  const {
    type,
    onToggleSelect,
    activeBtn,
    setActiveBtn,
    query,
    activeTab,
  } = props;

  const {
    videoTemplateProvidersInfo,
    getAssets,
  } = useMediaStore();

  // TODO: UNCOMENT AFTER MERGE
  // const [state, dispatch] = useReducer(reducer, initialState);

  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [pageNumber, setPageNumber] = useState(1);
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [uploadedItems, setUploadedItems] = useState([]);

  const uploadNewItems = () => {
    fetchItems({ source: activeBtn, isScrolling: true });
  };

  useEffect(() => {
    fetchItems({ source: activeBtn });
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

      setHasMore(data && data.length === perPage);
    } catch (e) {
      showError('An error occurred while loading items');
    } finally {
      setIsLoading(false);
      setIsInitialLoading(false);
    }
  };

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

  // TODO: UNCOMENT AFTER MERGE
  // const searchElement = (q) => {
  //   dispatch({
  //     type: ACTION_TYPES.SET_QUERY,
  //     value: q,
  //   });
  // };

  return (
    <>
      <h4 className="template__header-title">Choose your template</h4>
      <div className="library__block template__block">
        <div>
          <span>Find Free videos</span>
          {renderSidebar()}
        </div>
        <div className="library__search-box">
          {/* TODO: UNCOMENT AFTER MERGE */}
          {/* <SearchInput onSearch={searchElement} /> */}
        </div>
        <HorizontalStepper steps={['Video', 'Script', 'Overlay']} />
      </div>
      {isInitialLoading ? (
        <div>
          <CircleLoader
            size={100}
            css={{ margin: 'auto' }}
            loading
            color={LOADING_COLOR}
          />
        </div>
      ) : (
        <div className={classnames('library__items', 'template__items', `library__items--${type.toLowerCase()}`)}>
          {
                  items.length ? items.map(item => (
                    <div
                      key={item._id || item.url}
                      className={classnames('library__item', { 'library__item-selected': item.selected })}
                      onClick={e => onToggleSelect(e, item)}
                      aria-hidden="true"
                      role="button"
                      tabIndex="0"
                    >
                      <video src={item.preview || item.url} poster={item?.poster}>
                        <track />
                      </video>
                      <div className="library__item-actions">
                        <span>{item.name || getTitle(item, type)}</span>
                        <>
                          <div className="library__item-top template__item-top">
                            <button
                              className="library__item-select"
                              onClick={e => onToggleSelect(e, item)}
                            >
                              <SVGInline
                                className="library__item-top-icon"
                                svg={item.selected ? deselectIcon : selectIcon}
                              />
                            </button>
                          </div>
                          <button
                            className={classnames('template__item-preview')}
                            onClick={() => { /* todo something */
                            }}
                          >
                            Preview
                          </button>
                        </>
                      </div>
                    </div>
                  )) : null
                }
          { hasMore && <Waypoint bottomOffset="3%" onEnter={uploadNewItems} />}
        </div>
      )}
    </>
  );
});

MediaTemplate.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]),
    url: PropTypes.string.isRequired,
    title: PropTypes.string,
  })),
  onToggleSelect: PropTypes.func.isRequired,
  activeBtn: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
};

export default MediaTemplate;
