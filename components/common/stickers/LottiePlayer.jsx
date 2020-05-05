import React, { useState, useEffect } from 'react';

import PropTypes from '../../../lib/PropTypes';

import Lottie from '../../../lib/lottie/Lottie';

const LottiePlayer = ({ url, isStopped }) => {
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(data => data.json())
      .then(data => setImage(data));
  }, []);

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: image,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  return (
    <>
      {image && (
        <Lottie
          options={defaultOptions}
          isStopped={isStopped}
          width={80}
          height={80}
        />
      )}
    </>
  );
};

LottiePlayer.propTypes = {
  url: PropTypes.string.isRequired,
  isStopped: PropTypes.bool,
};

export default LottiePlayer;
