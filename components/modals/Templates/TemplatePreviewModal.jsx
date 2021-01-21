import React, { Fragment } from 'react';
import PropTypes from '../../../lib/PropTypes';

import VideoPlayer from '../../media/VideoGallery/VideoPlayer';

const TemplatePreviewModal = ({ options }) => {
  const { item } = options;

  return (
    <Fragment>
      <VideoPlayer
        url={item.url}
        containerClassName="template-preview-modal__container"
        videoClassName="template-preview-modal__video"
      />
      <div className="template-preview-modal__panel">
        <span className="template-preview-modal__panel-title">{item.title}</span>
        <button className="template-preview-modal__panel-button" onClick={() => {}}>Edit</button>
        <button className="template-preview-modal__panel-button-share" onClick={() => {}}>Share</button>
      </div>
    </Fragment>
  );
};

TemplatePreviewModal.propTypes = {
  options: PropTypes.shape({
    item: PropTypes.object.isRequired,
    onSelect: PropTypes.func.isRequired,
    activeTab: PropTypes.string.isRequired,
    volume: PropTypes.number,
    mute: PropTypes.bool,
    hasUse: PropTypes.bool,
  }),
};

export default TemplatePreviewModal;
