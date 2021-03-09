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

const PER_PAGE = 15;

const MediaTemplate = observer(() => {
  const {
    videoTemplateProvidersInfo,
    getAssets,
  } = useMediaStore();

  const [state, dispatch] = useReducer(reducer, initialState);
  const [activeBtn, setActiveBtn] = useState(LIBRARY_KEYS.PIXABAY);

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
          <VideoTemplate item={item} />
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
