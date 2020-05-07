import React, { useState, useEffect, useRef } from 'react';
import { useAsync } from 'react-async-hook';
import SVGInline from 'react-svg-inline';
import { Waypoint } from 'react-waypoint';

import PropTypes from '../../../lib/PropTypes';
import { isValidJsonUrl } from '../../../lib/popcorn/helpers';
import { loadUrl } from '../../../lib/requestCreator';

import useUserStore from '../../hooks/useUserStore';

import Lottie from '../../../lib/lottie/Lottie';

import trashIcon from '../../../public/static/svgImages/trash.svg';
import addIcon from '../../../public/static/svgImages/add-white.svg';

const fetchAnimation = async (url) => new Promise((resolve, reject) => {
  if (isValidJsonUrl(url)) {
    resolve(url);
  } else {
    reject(new Error('Not correct URL'));
  }
}).then(loadUrl);

const ContentItem = ({ item, onDelete, fetchItems, hasMore }) => {
  const [image, setImage] = useState(null);
  const [isPaused, setIsPaused] = useState(true);
  const animationElement = useRef(null);

  const { isSuperAdmin } = useUserStore();

  const { result: animation } = useAsync(fetchAnimation, [item.data]);


  useEffect(() => {
    setImage(animation);
  }, [animation]);

  const defaultOptions = {
    loop: true,
    autoplay: false,
    animationData: image,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  const load = () => {
    const { anim } = animationElement.current;
    anim.goToAndStop(anim.totalFrames / 2, true);
  };

  const onMouseLeave = () => {
    setIsPaused(true);
    const { anim } = animationElement.current;
    if (anim) {
      anim.goToAndStop(anim.totalFrames / 2, true);
    }
  };

  const onSelect = () => {
    console.log(item);
  };

  const uploadNewItems = () => {
    fetchItems();
  };

  return (
    <div className="stickers-content__item" onMouseEnter={() => setIsPaused(false)} onMouseLeave={onMouseLeave}>
      {image && (
        <Lottie
          options={defaultOptions}
          width="95%"
          height="95%"
          className="stickers-content__img"
          style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
          ref={animationElement}
          eventListeners={[{ eventName: 'DOMLoaded', callback: load }]}
          isPaused={isPaused}
        />
      )}
      {
        isSuperAdmin ? (
          <div className="stickers-content__actions">
            <button className="stickers-content__delete" onClick={() => onDelete(item._id)}>
              <SVGInline
                className="stickers-content__icon"
                svg={trashIcon}
              />
            </button>
            <button className="stickers-content__append" onClick={() => onSelect()}>
              <SVGInline
                className="stickers-content__icon"
                svg={addIcon}
              />
            </button>
          </div>
        ) : (
          <button type="button" className="animation-preview__add" />
        )
      }
      { hasMore && <Waypoint bottomOffset="3%" onEnter={uploadNewItems} /> }
    </div>
  );
};

ContentItem.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    data: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  fetchItems: PropTypes.func.isRequired,
  hasMore: PropTypes.bool.isRequired,
};

export default ContentItem;
