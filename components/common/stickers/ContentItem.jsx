import React, { useState, useEffect } from 'react';
import { useAsync } from 'react-async-hook';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../lib/PropTypes';
import { isValidJsonUrl } from '../../../lib/popcorn/helpers';
import { loadUrl } from '../../../lib/requestCreator';

import useUserStore from '../../hooks/useUserStore';
import useMediaStore from '../../hooks/useMediaStore';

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

const ContentItem = ({ item }) => {
  const [image, setImage] = useState(null);

  const { isSuperAdmin } = useUserStore();
  const { deleteJson } = useMediaStore();

  const { result: animation } = useAsync(fetchAnimation, [item.data]);

  useEffect(() => {
    setImage(animation);
  }, [animation]);

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: image,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  const onDelete = () => {
    deleteJson(item._id);
  };

  const onSelect = () => {
    console.log(item);
  };

  return (
    <div className="stickers-content__item">
      {image && (
        <Lottie
          options={defaultOptions}
          width="90%"
          height="90%"
          className="stickers-content__img"
          style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
        />
      )}
      {
        isSuperAdmin ? (
          <div className="stickers-content__actions">
            <button className="stickers-content__delete" onClick={() => onDelete()}>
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
    </div>
  );
};

ContentItem.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    data: PropTypes.string.isRequired,
  }).isRequired,
};

export default ContentItem;
