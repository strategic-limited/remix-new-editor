import React from 'react';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../lib/PropTypes';

import svgTextToSpeech from '../../public/static/images/toolbar/voice.svg';
import svgArrow from '../../public/static/images/double-arrow.svg';

const VoiceModal = ({ handleClose }) => {
  return (
    <div className="voice-modal__container">
      <div className="voice-modal__header">Text to speach</div>
      <div className="voice-modal__body">
        <SVGInline
          className="voice-modal__icon"
          svg={svgTextToSpeech}
          cleanup={['title']}
        />
        <p className="voice-modal__text">Your voice is recorded and added to the library</p>
        <button className="voice-modal__btn">
          <span>Got to the library</span>
          <SVGInline
            className="voice-modal__icon-arrow"
            svg={svgArrow}
            cleanup={['title']}
          />
        </button>
      </div>
    </div>
  );
};

VoiceModal.propTypes = {
  handleClose: PropTypes.func.isRequired,
};

export default VoiceModal;
