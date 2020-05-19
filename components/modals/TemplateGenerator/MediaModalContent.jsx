import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import useMediaStore from '../../hooks/useMediaStore';
import { PROVIDERS, perPage } from '../../../lib/constants/library';
import { ASSET_TYPES } from '../../../lib/constants/media';
import { showError } from '../../../lib/services/alertService';
import VideoGallery from '../../media/VideoGallery/VideoGallery';

const MediaModalContent = observer(({ inWindow, useVideo }) => {
  const mediaStore = useMediaStore();
  const provider = PROVIDERS.USER;
  const assetType = ASSET_TYPES.VIDEO;
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [hasMore, setHasMore] = useState(true);
  const [videos, setVideos] = useState([]);

  const resetParams = () => {
    setPage(1);
    setHasMore(true);
    setVideos([]);
  };

  const getAssets = async (reset = false) => {
    if (reset) {
      resetParams();
    }

    if (hasMore) {
      try {
        const results = await mediaStore.getAssets({
          assetType,
          page,
          perPage,
          query,
          providerName: provider,
        });
        const hasNextPage = results.length === perPage;
        setVideos(videos.concat(results));
        setHasMore(hasNextPage);
        if (hasNextPage) {
          setPage(page + 1);
        }
      } catch (e) {
        console.error(e);
        showError(e.message);
      }
    }
  };

  useEffect(() => {
    if (hasMore) {
      getAssets();
    }
  }, [page, query]);

  return (
    <div className="generator-body">
      <input
        className="generator-search"
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={() => getAssets(true)}
        placeholder="Search through your content..."
      />
      <VideoGallery
        hasMore={hasMore}
        initialLoad={false}
        className="tg-media-items media-gallery"
        loadMore={getAssets}
        useWindow={inWindow}
        items={Array.from(videos)}
        onSelect={useVideo}
      />
    </div>
  );
});

MediaModalContent.propTypes = {
  inWindow: PropTypes.bool,
  useVideo: PropTypes.func.isRequired,
};

MediaModalContent.defaultProps = {
  inWindow: false,
};

export default MediaModalContent;
