import React, { useEffect, useRef, useState } from 'react';

import PropTypes from '../../../lib/PropTypes';

import Lottie from '../../../lib/lottie/Lottie';

const LottieItem = ({ item }) => {
  const [file, setFile] = useState();
  const animationElement = useRef(null);

  useEffect(() => {
    const reader = new FileReader();
    reader.readAsText(item, 'UTF-8');
    reader.onload = evt => {
      setFile(JSON.parse(evt.target.result));
    };
  }, [item]);

  const defaultOptions = {
    loop: true,
    autoplay: false,
    animationData: file,
    renderer: 'canvas',
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  const load = () => {
    const { anim } = animationElement.current;
    anim.goToAndStop(anim.totalFrames / 2, true);

    const canvas = document.querySelector('.stickers-content__lottie canvas');
    const dataURL = canvas.toDataURL();
    console.log(dataURL);
  };

  return (
    <div className="stickers-content__lottie">
      { item
        && (
        <Lottie
          options={defaultOptions}
          width="95%"
          height="95%"
          className="stickers-content__img"
          style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          ref={animationElement}
          eventListeners={[{ eventName: 'DOMLoaded', callback: load }]}
          isStopped
        />
        )}
    </div>
  );
};

LottieItem.propTypes = {
  item: PropTypes.shape({}),
};

export default LottieItem;
