import React, { useState, useEffect, useRef } from 'react';
import { useAsync } from 'react-async-hook';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../lib/PropTypes';
import { isValidJsonUrl } from '../../../lib/popcorn/helpers';
import { loadUrl } from '../../../lib/requestCreator';

import useUserStore from '../../hooks/useUserStore';

import Lottie from '../../../lib/lottie/Lottie';

import trashIcon from '../../../public/static/svgImages/trash.svg';
import addIcon from '../../../public/static/svgImages/add-white.svg';

const ContentItem = ({ item, onDelete }) => {
  const { isSuperAdmin } = useUserStore();

  const onSelect = () => {
    console.log(item);
  };

  return (
    <div className="stickers-content__item">
      {item.preview && (
        <div className="stickers-content__img">
          <img src={item.preview} alt="" />
        </div>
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
    </div>
  );
};

ContentItem.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    preview: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ContentItem;
