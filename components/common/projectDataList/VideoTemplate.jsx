import React, { useRef } from 'react';
import PropTypes from 'prop-types';

const VideoTemplate = (props) => {
  const { onSelect, item: { url, preview, title, poster }, item, className, onPreview } = props;
  const previewContainer = useRef(null);

  const togglePreview = (state) => {
    if (previewContainer && previewContainer.current) {
      previewContainer.current[state ? 'play' : 'pause']();
    }
  };
  const isWebm = React.useMemo(() => {
    const link = preview || url;
    return link.includes('webm');
  }, [preview, url]);

  return (
    <div
      className={`video-tile ${className}`}
      style={{ backgroundImage: `url(${poster || 'https://cdn.vidcloud.io/revolution/resources/poster.png'})` }}
      onClick={() => onSelect(item)}
      onKeyDown={() => onSelect(item)}
      role="button"
      tabIndex="0"
    >
      <video
        className="video"
        ref={previewContainer}
        muted
        preload="metadata"
      >
        <source src={preview || url} type={isWebm ? 'video/webm' : 'video/mp4'} />
      </video>
      {/* eslint-disable-next-line jsx-a11y/mouse-events-have-key-events */}
      <div
        className="overlay"
        onMouseOver={() => togglePreview(true)}
        onMouseOut={() => togglePreview(false)}
      >
        <div
          className="buttons-container"
        >
          <p>{title}</p>
          <button className="video__item__button" onClick={onPreview}>Preview</button>
        </div>
      </div>
    </div>
  );
};

VideoTemplate.propTypes = {
  item: PropTypes.shape({
    url: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    preview: PropTypes.string,
    poster: PropTypes.string,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
  onPreview: PropTypes.func.isRequired,
  className: PropTypes.string,
  onToggleSelect: PropTypes.func.isRequired,
};

export default React.memo(VideoTemplate);
