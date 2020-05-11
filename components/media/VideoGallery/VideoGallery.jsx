import React from 'react';
import PropTypes from 'prop-types';
import Gallery from 'react-masonry-infinite';
import { Grid } from '@material-ui/core';
import { LibrarySpinner } from '../Loader';
import VideoTile from './VideoTile';
import useModalStore from '../../hooks/useModalStore';
import { VIDEO_PLAYER_MODAL } from '../../../lib/constants/modals';

const VideoGallery = (props) => {
  const { items, loadMore, hasMore, inWindow, onSelect, initialLoad } = props;
  const { openModal } = useModalStore();
  const sizes = inWindow
    ? [
      { columns: 1, gutter: 20 },
    ]
    : [
      { columns: 1, gutter: 30 },
    ];

  return (
    <Gallery
      initialLoad={initialLoad}
      hasMore={hasMore}
      className="tg-media-items media-gallery"
      loadMore={loadMore}
      useWindow={inWindow}
      loader={<LibrarySpinner />}
      sizes={sizes}
    >
      {
        items.map(item => (
          <Grid container key={item._id}>
            <Grid item xs={3}>
              <VideoTile
                url={item.url}
                title={item.title}
                preview={item.preview}
                onPreview={
                  () => openModal(VIDEO_PLAYER_MODAL, { url: item.url, title: item.title })
                }
                onSelect={() => onSelect(item)}
              />
            </Grid>
          </Grid>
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
    preview: PropTypes.string.isRequired,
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
