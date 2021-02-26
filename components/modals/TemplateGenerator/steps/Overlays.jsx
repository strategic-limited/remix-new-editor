/* eslint-disable react/prop-types */
import React, { useState, useEffect, useReducer } from 'react';
import { observer } from 'mobx-react';
import SearchIcon from '@material-ui/icons/Search';

import usePresetStore from '../../../hooks/usePresetStore';

import Preview from '../../../common/projectDataList/Preview';
import List from '../../../common/gallery/List';

import { initialState as listInitialState, reducer as listReducer } from '../../../../lib/utils/reducers/listReducer';

import { JSON_TRANSITION_TABS } from '../../../../lib/constants/jsonTransition';
import { ACTION_TYPES } from '../../../../lib/constants/reducers/listReducer';
import { makeTypes } from '../../../../lib/constants/makes';

const PER_PAGE = 15;

const Overlays = observer(() => {
  const [overlaysList, dispatchOverlaysList] = useReducer(listReducer, listInitialState);

  const [query, setQuery] = useState('');
  const [searchedOverlays, setSearchedOverlays] = useState(overlaysList);

  const { setPreviewData } = usePresetStore();

  useEffect(() => {
    dispatchOverlaysList({
      type: ACTION_TYPES.SET_INITIAL,
      value: {
        path: '/api/makes/revolution',
        content: ({ item }) => {
          const { project, thumbnail } = item;
          setPreviewData(project.data);
          return (
            <Preview
              needHover
              className="overlays__item"
              overlay={item}
              activeItem={item}
              preview={thumbnail}
              onClick={() => {
                // TODO: Add logic for select preview
              }}
            />
          );
        },
        filter: JSON_TRANSITION_TABS['16:9'].data,
        perPage: PER_PAGE,
        params: { segment: makeTypes.TRANSITIONS },
      },
    });
  }, []);

  useEffect(() => {
    if (overlaysList) {
      setSearchedOverlays(overlaysList);
    }
  }, [overlaysList]);

  const onSearchElement = ({ target }) => {
    const { value } = target;
    setQuery(value);
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      searchElement();
    }
  };

  const searchElement = () => {
    if (query !== '') {
      const copyOfOverlayList = { ...overlaysList };
      copyOfOverlayList.items = copyOfOverlayList.items.filter((overlay) => (
        overlay.project.name.toLowerCase().search(query.toLowerCase()) !== -1
      ));
      setSearchedOverlays(copyOfOverlayList);
    } else {
      setSearchedOverlays(overlaysList);
    }
  };

  return (
    <>
      <div className="overlays__header">
        <h4 className="overlays__header-title">Choose your overlay</h4>
        <div className="library__search-box">
          <input
            className="library__search white-text-input"
            type="text"
            value={query}
            onChange={onSearchElement}
            onKeyDown={handleSearchKeyDown}
            placeholder="search ..."
          />
          <div className="library__search-icon-box">
            <SearchIcon onClick={searchElement} />
          </div>
        </div>
      </div>
      <List
        list={searchedOverlays}
        dispatchList={dispatchOverlaysList}
        className="overlays__content"
      />
    </>
  );
});

export default Overlays;
