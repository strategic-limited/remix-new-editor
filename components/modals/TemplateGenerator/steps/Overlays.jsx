import React, { useState, useEffect } from 'react';
import SearchIcon from '@material-ui/icons/Search';

import { observer } from 'mobx-react';
import { Waypoint } from 'react-waypoint';

import Preview from '../../../common/projectDataList/Preview';

import useMakeStore from '../../../hooks/useMakeStore';
import usePresetStore from '../../../hooks/usePresetStore';

import { LoaderCircle } from '../../../media/Loader';

import { JSON_TRANSITION_TABS } from '../../../../lib/constants/jsonTransition';
import { showError } from '../../../../lib/services/alertService';

const PER_PAGE = 15;

const Overlays = observer(() => {
  const { getJsonTransitions } = useMakeStore();
  const { setPreviewData } = usePresetStore();

  const [activeItem, setActiveItem] = useState();
  const [preview, setPreview] = useState('');
  const [overlays, setOverlays] = useState([]);
  const [searchedOverlays, setSearchedOverlays] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');

  useEffect(() => {
    getItems();
  }, []);

  const getItems = async () => {
    const filter = JSON_TRANSITION_TABS['16:9'].data;
    setIsLoading(true);
    try {
      const results = await getJsonTransitions({
        query: '',
        page,
        PER_PAGE,
        filter,
      });

      if (page === 1) {
        setOverlays(results);
        setSearchedOverlays(results);
        await setPreviewData(results[0].project.data);
        setPreview(results[0].thumbnail);
        setActiveItem(results[0]);
      } else {
        setOverlays(elements => [...elements, ...results]);
      }

      const hasNextPage = results.length === PER_PAGE;
      setHasMore(hasNextPage);

      if (hasNextPage) {
        setPage(page + 1);
      }
      setIsLoading(false);
    } catch (e) {
      setIsLoading(false);
      await showError(e.message);
    }
  };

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
      const filteredOverlays = overlays.filter((overlay) => (
        overlay.project.name.toLowerCase().search(query.toLowerCase()) !== -1
      ));
      setSearchedOverlays(filteredOverlays);
    } else {
      setSearchedOverlays(overlays);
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
      <div className="overlays__content">
        {!isLoading && searchedOverlays ? searchedOverlays.map((overlay) => (
          <Preview
            key={`${overlay.project.name}-overlay`}
            needHover
            preview={preview}
            activeItem={activeItem}
            className="overlays__item"
            overlay={overlay}
          />
        )) : (
          <LoaderCircle />
        )}
        { hasMore && <Waypoint bottomOffset="3%" onEnter={() => {}} /> }
      </div>
    </>
  );
});

export default Overlays;
