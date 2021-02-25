import React, { useEffect, useState, memo } from 'react';
import SVGInline from 'react-svg-inline';
import PropTypes from '../../../lib/PropTypes';

import addIcon from '../../../public/static/svgImages/modals/niche-preview-icon.svg';

const NicheScriptsPreviewModal = memo(({ options }) => {
  const { item } = options;

  const [textInfo, setTextInfo] = useState([]);

  useEffect(() => {
    if (item) {
      item.media.forEach((media) => {
        media.tracks.forEach((track) => {
          track.trackEvents.forEach((trackEvent) => {
            if (trackEvent.type === 'text' || trackEvent.type === 'combined') {
              setTextInfo([...textInfo, trackEvent.popcornOptions.text]);
            }
          });
        });
      });
    }
  }, [item]);

  const onHandleSelect = () => {
    // TODO: Add select logic for TG
  };

  return (
    <div className="niche-scripts-preview-modal__box">
      <div className="niche-scripts-preview-modal__title">
        <SVGInline
          className="niche-scripts-preview-modal__icon"
          svg={addIcon}
        />
      </div>
      <div className="niche-scripts-preview-modal__content">
        {textInfo && textInfo.map((text) => <span key={`${text}-data`}>{text}</span>)}
      </div>
      <button className="niche-scripts-preview-modal__button" onClick={onHandleSelect}>
        Select
      </button>
    </div>
  );
});

NicheScriptsPreviewModal.propTypes = {
  options: PropTypes.shape({
    item: PropTypes.shape().isRequired,
  }).isRequired,
};

export default NicheScriptsPreviewModal;
