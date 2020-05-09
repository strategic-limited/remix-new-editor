import React, { useEffect, useRef, useState } from 'react';

import PropTypes from '../../../lib/PropTypes';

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

  useEffect(() => {
    if (items && items.length) {
      (async () => {
        const promise = Promise.resolve();
        const elements = await Promise.all(items.map(file => (
          promise.then(async () => {
            const data = await pFileReader(file);
            return { data: JSON.parse(data) };
          }))));
        setImages(elements);

        function pFileReader(file) {
          return new Promise((resolve) => {
            const reader = new FileReader();
            reader.readAsText(file, 'UTF-8');
            reader.onload = (event) => resolve(event.target.result);
          });
        }
      })();
    }
  }, [items]);

  const load = () => {
    const { anim } = animationElement.current;
    anim.goToAndStop(anim.totalFrames / 2, true);

    const canvas = document.querySelectorAll('.stickers-content__lottie canvas');

    const prewImg = [];
    canvas.forEach(item => {
      prewImg.push(item.toDataURL());
    });

    if (!previews) {
      setPreviews(prewImg);
    }
  };

  if (!items || !items.length) {
    return null;
  }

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
              key={items[i].name}
              options={defaultOptions}
              width="95%"
              height="95%"
              className="stickers-content__img"
              style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
              ref={animationElement}
              eventListeners={[{ eventName: 'DOMLoaded', callback: load }]}
              isStopped
            />
          );
        })
      }
    </div>
  );
};

LottieItem.propTypes = {
  items: PropTypes.arrayOrObservableArray,
  setFilesToUpload: PropTypes.func.isRequired,
  isReadyToDeploy: PropTypes.bool.isRequired,
};

export default LottieItem;
