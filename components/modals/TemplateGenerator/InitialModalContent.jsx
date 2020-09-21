import React from 'react';
import PropTypes from 'prop-types';
import SVGInline from 'react-svg-inline';

import generatorImg from '../../../public/static/images/generator.svg';
import HelpIconComponent from "../../common/HelpIcon";

export default function InitialModalContent({ accept, decline }) {
  return (
    <>
      <div className="generator-offer__text-box">
        <p className="generator-offer__text">Do you want to use the Template Generator?</p>
        <HelpIconComponent
          message={`
            You can create your template with over
            400 base-level video and Niche scripts.
            Select the video of your choice first,
            followed by the niche scripts and your template is ready.
          `}
        />
      </div>
      <SVGInline
        className="generator-img"
        svg={generatorImg}
        cleanup={['title']}
      />
      <div className="generator-offer__btns">
        <button
          className="generator-offer__btn generator-offer__yes"
          onClick={accept}
        >
          Yes
        </button>
        <button
          className="generator-offer__btn generator-offer__no"
          onClick={decline}
        >
          No, thanks
        </button>
      </div>
    </>
  );
}

InitialModalContent.propTypes = {
  accept: PropTypes.func.isRequired,
  decline: PropTypes.func.isRequired,
};
