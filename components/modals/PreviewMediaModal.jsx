import React from 'react';
import PropTypes from 'prop-types';

import VideoPlayer from '../media/VideoGallery/VideoPlayer';
import { ASSET_TYPES } from '../../lib/constants/media';

const PreviewMediaModal = ({ handleClose, options }) => {
  const { item, volume, mute, activeTab } = options;

  const handleUseVideo = () => {
    options.onSelect({ ...item, volume, mute });
    handleClose();
  };

  const getTitle = () => {
    let tag;

    if (Array.isArray(item.tags)) {
      if (item.tags.length >= 1) {
        tag = item.tags[0];
      } else {
        tag = 'Video';
      }
    } else {
      if (item.tags !== undefined) {
        tag = item.tags.split(',')[0];
      } else {
        tag = 'Video';
      }
    }

    return `${tag[0].toUpperCase() + tag.slice(1)} by ${item.user}`;
  };

  return (
    <div className="preview-media-modal">
      {activeTab.toLowerCase() === ASSET_TYPES.IMAGE ? (
        <div className="preview-image-container">
          <img className="preview-image" src={item.url} alt={`preview-${item.kind}`} />
        </div>
      ) : (
        <>
          <div className="preview-video-player-title-container">
            <span>{item.name || getTitle()}</span>
          </div>
          <VideoPlayer
            url={item.url}
            containerClassName="preview-video-player-container"
            videoClassName="preview-video-player"
          />
        </>
      )}
      <div className="preview-video-buttons-container">
        <button className="preview-video-button-hidden" />
        <button className="preview-video-button" onClick={handleUseVideo}>Use</button>
        <button className="preview-video-button-cancel" onClick={handleClose}>Cancel</button>
      </div>
    </div>
  );
};

PreviewMediaModal.propTypes = {
  options: PropTypes.shape({
    item: PropTypes.object.isRequired,
    onSelect: PropTypes.func.isRequired,
    activeTab: PropTypes.string.isRequired,
    volume: PropTypes.number,
    mute: PropTypes.bool,
  }),
  handleClose: PropTypes.func.isRequired,
};

export default PreviewMediaModal;
