import React, { useState } from 'react';
import { useAsync } from 'react-async-hook';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../lib/PropTypes';
import { isValidJsonUrl } from '../../../lib/popcorn/helpers';
import { loadUrl } from '../../../lib/requestCreator';

import useUserStore from '../../hooks/useUserStore';

import trashIcon from '../../../public/static/svgImages/trash.svg';
import addIcon from '../../../public/static/svgImages/add-white.svg';
import Lottie from '../../../lib/lottie/Lottie';

const fetchAnimation = async (url) => new Promise((resolve, reject) => {
  if (isValidJsonUrl(url)) {
    resolve(url);
  } else {
    reject(new Error('Not correct URL'));
  }
}).then(loadUrl);

const ContentItem = ({ item, onDelete, onSelect }) => {
  const { isSuperAdmin } = useUserStore();
  const [isPlaying, setIsPlaying] = useState(false);

  const onMouseEnter = () => {
    setIsPlaying(true);
  };

  const onMouseLeave = () => {
    setIsPlaying(false);
  };

  const { result: animation } = useAsync(fetchAnimation, [item.data]);

  const options = React.useMemo(() => ({
    loop: true,
    autoplay: true,
    animationData: animation,
    rendererSettings: {
      viewBoxOnly: false,
      preserveAspectRatio: 'xMidYMid slice',
    },
  }), [animation]);

  return (
    <div className="lower-thirds-content__item" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      {item.preview && !isPlaying && (
        <div className="lower-thirds-content__img">
          <img src={item.preview} alt="" />
        </div>
      )}

      {isPlaying && (
        <Lottie
          options={options}
          speed={1}
          looped={false}
          className="lower-thirds-content__preview"
        />
      )}

      {
        isSuperAdmin ? (
          <div className="lower-thirds-content__actions">
            <button className="stickers-content__delete" onClick={() => onDelete(item._id)}>
              <SVGInline
                className="lower-thirds-content__icon"
                svg={trashIcon}
              />
            </button>
            <button className="lower-thirds-content__append" onClick={() => onSelect(item)}>
              <SVGInline
                className="lower-thirds-content__icon"
                svg={addIcon}
              />
            </button>
          </div>
        ) : (
          <button type="button" className="animation-preview__add" onClick={() => onSelect(item)} />
        )
      }
    </div>
  );
};

ContentItem.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    preview: PropTypes.string.isRequired,
    data: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default ContentItem;
