import React, { useEffect, useRef, useState } from 'react';

import PropTypes from '../../../lib/PropTypes';

import useMediaStore from '../../hooks/useMediaStore';

import Lottie from '../../../lib/lottie/Lottie';


const LottieItem = ({ item }) => {
  const [image, setImage] = useState();
  const animationElement = useRef(null);

  // const { uploadMedia, jsonAsset } = useMediaStore();

  useEffect(() => {
    if (item) {
      const reader = new FileReader();
      reader.readAsText(item, 'UTF-8');
      reader.onload = evt => {
        setImage(JSON.parse(evt.target.result));
      };
    }
  }, [item]);

  const defaultOptions = {
    loop: true,
    autoplay: false,
    animationData: image,
    renderer: 'canvas',
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  const load = () => {
    const { anim } = animationElement.current;
    anim.goToAndStop(anim.totalFrames / 2, true);

    // const canvas = anim.container;
    // const preview = canvas.toDataURL();
    // console.log(preview);

    // const asset = await uploadMedia({ item, preview });
    // await jsonAsset(asset, 'stickers');
    // anim.destroy();
  };

  return (
    <div className="stickers-content__lottie">
      {image && (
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
