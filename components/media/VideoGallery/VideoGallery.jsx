import React from 'react';
import PropTypes from 'prop-types';
import Gallery from 'react-masonry-infinite';
import { LibrarySpinner } from '../Loader';
import VideoTile from './VideoTile';
import useModalStore from '../../hooks/useModalStore';
import { VIDEO_PLAYER_MODAL } from '../../../lib/constants/modals';

const VideoGallery = (props) => {
  const { items, loadMore, hasMore, inWindow, onSelect, initialLoad } = props;
  const { openModal } = useModalStore();
  const sizes = inWindow
    ? [
      { columns: 2, gutter: 20 },
    ]
    : [
      { columns: 2, gutter: 30 },
    ];

  return (
    <Gallery
      initialLoad={initialLoad}
      hasMore={hasMore}
      className="generator-gallery"
      loadMore={loadMore}
      useWindow={inWindow}
      loader={<LibrarySpinner />}
      sizes={sizes}
    >
      {
        items.map(item => (
          <div className="generator-item" key={item._id}>
            <VideoTile
              url={item.url}
              title={item.title}
              preview={item.preview}
              onPreview={
                () => openModal(VIDEO_PLAYER_MODAL, { url: item.url, title: item.title })
              }
              onSelect={() => onSelect(item)}
            />
          </div>
        ))
      }
    </Gallery>
  );
};

VideoGallery.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    preview: PropTypes.string,
  })),
  loadMore: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
  hasMore: PropTypes.bool.isRequired,
  initialLoad: PropTypes.bool,
  inWindow: PropTypes.bool,
};

VideoGallery.defaultProps = {
  inWindow: false,
  initialLoad: false,
};

export default VideoGallery;
