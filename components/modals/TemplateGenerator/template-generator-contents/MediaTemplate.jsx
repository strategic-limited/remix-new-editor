/* eslint-disable react/prop-types */
import React, { useEffect, useState, useReducer } from 'react';
import { observer } from 'mobx-react';
import { LIBRARY_KEYS, tabItems } from '../../../../lib/constants/library';
import useMediaStore from '../../../hooks/useMediaStore';
import { initialState, reducer } from '../../../../lib/utils/reducers/listReducer';
import ProviderList from '../../../common/library/ProviderList';
import SearchInput from '../../../form/SearchInput';
import { ACTION_TYPES } from '../../../../lib/constants/reducers/listReducer';
import List from '../../../common/gallery/List';
import { ASSET_TYPES } from '../../../../lib/constants/media';
import { VideoTemplate } from '../../../common/projectDataList/VideoTemplate';
import useMultiselectTemplateStore from '../../../hooks/useMultiselectTemplateStore';

const PER_PAGE = 15;

const MediaTemplate = observer(() => {
  const {
    videoTemplateProvidersInfo,
    getAssets,
  } = useMediaStore();

  const {
    isItemInCollection,
    addToVideoCollection,
    deleteItemFromCollection,
  } = useMultiselectTemplateStore();

  const [state, dispatch] = useReducer(reducer, initialState);
  const [activeBtn, setActiveBtn] = useState(LIBRARY_KEYS.PIXABAY);
  // const [selectedIds, setSelectedIds] = useState([]);

  // const selectedItems = React.useMemo(() => {
  //   if (selectedItemsId) {
  //     const newArr = items.map(item => {
  //       if (isItemPresent(item)) {
  //         item.selected = true;
  //       } else {
  //         item.selected = false;
  //       }
  //       return item;
  //     });
  //     return newArr;
  //   } else {
  //     return items;
  //   }
  // }, [selectedItemsId.length, items]);

  const onToggleSelect = (e, item) => {
    e.stopPropagation();
    if (isItemInCollection(item)) {
      deleteItemFromCollection(item);
    } else {
      // item.src = item.src || item.url;
      // item.type = MEDIA_TYPES[activeTab];
      // item.kind = activeTab.toLowerCase();
      addToVideoCollection(item);
    }
  };

  useEffect(() => {
    dispatch({
      type: ACTION_TYPES.SET_INITIAL,
      value: {
        path: 'api/users/me/media-assets',
        provider: {
          providerName: activeBtn,
          assetType: ASSET_TYPES.VIDEO,
          getList: getAssets,
        },
        content: ({ item }) => (
          <VideoTemplate
            item={item}
            onToggleSelect={onToggleSelect}
          />
        ),
        perPage: PER_PAGE,
        orderBy: {
          createdAt: -1,
        },
      },
    });
  }, [activeBtn]);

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
  ), [activeBtn, videoTemplateProvidersInfo]);

  const searchElement = (q) => {
    dispatch({
      type: ACTION_TYPES.SET_QUERY,
      value: q,
    });
  };

  return (
    <div className="template__row template__row-first">
      {console.log('render MEdiaTemplate')}
      <h4 className="template__header-title">Choose your template</h4>
      <div className="library__block template__block">
        <div>
          <span>Find Free videos</span>
          {renderSidebar()}
        </div>
        <div className="template__search-box">
          <div className="template__search-box-input">
            <SearchInput onSearch={searchElement} />
          </div>
          <div className="template__search-box-btn">
            <button className="btn-add">Add to timeline</button>
          </div>
        </div>
      </div>
      <List
        list={state}
        dispatchList={dispatch}
        activeBtn={activeBtn}
        contentClassName="library__items template__items"
      />
    </div>
  );
});

export default MediaTemplate;
