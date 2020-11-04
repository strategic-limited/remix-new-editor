import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { observer } from 'mobx-react';

import { generatorTabs } from '../../../lib/constants/templateGenerator';

import useMediaStore from '../../hooks/useMediaStore';
import useUserStore from '../../hooks/useUserStore';
import { FEATURES } from '../../../lib/constants/features';
import { ASSET_TYPES } from '../../../lib/constants/media';
import { LIBRARY_KEYS } from '../../../lib/constants/library';
import { showError } from '../../../lib/services/alertService';
import VideoGallery from '../../media/VideoGallery/VideoGallery';

const perPage = 10;

const MediaModalContent = observer(({ inWindow, useVideo, setHeader }) => {
  const mediaStore = useMediaStore();
  const userStore = useUserStore();
  const { isfeatureEnabled } = userStore;
  const provider = mediaStore.providersList.USER;
  const remoteProvider = mediaStore.providersList.REMOTE;
  const pexelsProvider = mediaStore.providersList.PEXELS;
  const pixabayProvider = mediaStore.providersList.PIXABAY;
  const assetType = ASSET_TYPES.VIDEO;
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [hasMore, setHasMore] = useState(true);
  const [videos, setVideos] = useState([]);
  const [activeTab, setTab] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const providers = {
    0: remoteProvider,
    1: provider,
    2: pexelsProvider,
    3: pixabayProvider,
  };

  if (!isfeatureEnabled(FEATURES.PIXABAY_VIDEO_INTEGRATION)) {
    generatorTabs.forEach(tab => {
      if (tab.label.toUpperCase() === LIBRARY_KEYS.PIXABAY) {
        generatorTabs.splice(generatorTabs.indexOf(tab));
      }
    });
    delete providers[3];
  }
  if (!isfeatureEnabled(FEATURES.PEXELS_VIDEO_INTEGRATION)) {
    generatorTabs.forEach(tab => {
      if (tab.label.toUpperCase() === LIBRARY_KEYS.PEXELS) {
        generatorTabs.splice(generatorTabs.indexOf(tab));
      }
    });
    delete providers[2];
  }

  useEffect(() => {
    setHeader({ activeTab, setTab, tabs: generatorTabs });
  }, [activeTab]);

  const resetParams = () => {
    setPage(1);
    setHasMore(true);
    setVideos([]);
  };

  const getAssets = React.useCallback(async (reset = false) => {
    if (isLoading) {
      return;
    }
    setIsLoading(true);
    if (reset) {
      resetParams();
    }

    if (hasMore) {
      try {
        let results = '';
        results = await mediaStore.getAssets({
          assetType,
          page,
          perPage,
          query,
          providerName: providers[activeTab],
        });
        const hasNextPage = results.length === perPage;
        setVideos(videos.concat(results));
        setHasMore(hasNextPage);
        if (hasNextPage) {
          setPage(page + 1);
        }
      } catch (e) {
        console.error(e);
        setHasMore(false);
        showError(e.message);
      } finally {
        setIsLoading(false);
      }
    }
  }, [isLoading, activeTab, assetType, hasMore, mediaStore, page, provider, query, videos]);


  useEffect(() => {
    resetParams();
  }, [activeTab]);

  useEffect(() => {
    if (page === 1 && hasMore && !videos.length) {
      getAssets();
    }
  }, [page, hasMore, videos, getAssets]);

  return (
    <div className="generator-body">
      <input
        className="generator-search"
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        onKeyDown={({ keyCode }) => {
          if (keyCode === 13) {
            resetParams();
          }
        }}
        placeholder="Type in the keyword and press ENTER to start search..."
      />
      <VideoGallery
        hasMore={hasMore}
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
  setHeader: PropTypes.func.isRequired,
};

MediaModalContent.defaultProps = {
  inWindow: false,
};

export default MediaModalContent;
