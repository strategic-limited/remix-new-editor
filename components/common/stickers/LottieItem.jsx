import React, { useEffect, useRef, useState } from 'react';

import PropTypes from '../../../lib/PropTypes';

import useMediaStore from '../../hooks/useMediaStore';

import Lottie from '../../../lib/lottie/Lottie';


const LottieItem = ({ items, setFilesToUpload, isReadyToDeploy }) => {
  const [images, setImages] = useState();
  const [previews, setPreviews] = useState();
  const animationElement = useRef(null);

  useEffect(() => {
    if (!isReadyToDeploy) {
      if (previews) {
        const newArr = [];
        items.forEach((item, i) => {
          newArr.push({ data: item, preview: previews[i] });
        });
        setFilesToUpload(newArr);
      }
    }
  }, [previews]);

  // const { uploadMedia, jsonAsset } = useMediaStore();

  // useEffect(() => {
  //   if (items) {
  //     const reader = new FileReader();
  //     reader.readAsText(items, 'UTF-8');
  //     reader.onload = evt => {
  //       setImages(JSON.parse(evt.target.result));
  //     };
  //   }
  // }, [items]);

  useEffect(() => {
    if (items && items.length) {
      const elemenst = [];
      items.forEach(item => {
        const reader = new FileReader();
        reader.readAsText(item, 'UTF-8');
        reader.onload = evt => {
          elemenst.push({ data: JSON.parse(evt.target.result) });
        };
      });
      setImages(elemenst);
    }
  }, [items]);

  const load = () => {
    const { anim } = animationElement.current;
    anim.goToAndStop(anim.totalFrames / 2, true);

    const canvas = document.querySelectorAll('.stickers-content__lottie canvas');

    // const canvas = anim.container;
    // const preview = canvas.toDataURL();
    const prewImg = [];
    canvas.forEach(item => {
      prewImg.push(item.toDataURL());
    });

    if (!previews) {
      setPreviews(prewImg);
    }


    // const asset = await uploadMedia({ item, preview });
    // await jsonAsset(asset, 'stickers');
  };

  return (
    <div className="stickers-content__lottie">
      {
        images && images.length && images.map((image, i) => {
          const defaultOptions = {
            loop: true,
            autoplay: false,
            animationData: image.data,
            renderer: 'canvas',
            rendererSettings: {
              preserveAspectRatio: 'xMidYMid slice',
            },
          };

          return (
            <Lottie
              key={i}
              options={defaultOptions}
              width="95%"
              height="95%"
              className="stickers-content__img"
              style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
              ref={animationElement}
              eventListeners={[{ eventName: 'DOMLoaded', callback: load }]}
              isStopped
            />
          )
        })
      }
    </div>
  );
};

LottieItem.propTypes = {
  items: PropTypes.arrayOrObservableArray,
};

export default LottieItem;
