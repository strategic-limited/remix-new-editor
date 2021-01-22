import React, { Fragment } from 'react';
import PropTypes from '../../../lib/PropTypes';

import VideoPlayer from '../../media/VideoGallery/VideoPlayer';

const TemplatePreviewModal = ({ options }) => {
  const { item, mute } = options;

  return (
    <Fragment>
      <VideoPlayer
        autoPlay
        url={item.preview}
        muted={mute}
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
    item: PropTypes.shape({
      preview: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    }).isRequired,
    mute: PropTypes.bool,
  }),
};

TemplatePreviewModal.defaultProps = {
  options: {
    mute: false,
  },
};

export default TemplatePreviewModal;
