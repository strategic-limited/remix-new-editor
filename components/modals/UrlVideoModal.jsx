import React, { Fragment, useState } from 'react';
import SVGInline from 'react-svg-inline';

import useProjectStore from '../hooks/useProjectStore';
import useModalStore from '../hooks/useModalStore';

import * as VALIDATORS from '../../lib/validators';
import { URL_RULE } from '../../lib/constants/regExps';
import { TYPES } from '../../lib/constants/validator';
import { MEDIA_TYPES } from '../../lib/constants/popcorn';
import { ASSET_TYPES } from '../../lib/constants/media';
import { URL_VIDEO_MODAL } from '../../lib/constants/modals';

import linkIcon from '../../public/static/svgImages/link.svg';
import socialImg from '../../public/static/svgImages/social-link-image.svg';

const UrlVideoModal = () => {
  const [currentValue, setCurrentValue] = useState('');
  const [isLoading, setIsLoading] = useState('');
  const [error, setError] = useState('');

  const { addElement } = useProjectStore();
  const { closeModal } = useModalStore();

  const onSelect = async (item) => {
    if (isLoading) {
      return;
    }
    item.src = item.src || item.url;
    item.type = MEDIA_TYPES.VIDEO;
    item.kind = ASSET_TYPES.VIDEO;

    setIsLoading(true);
    try {
      await addElement(item);
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
      closeModal(URL_VIDEO_MODAL);
    }
  };

  const onEnter = (url) => {
    if (url && !URL_RULE.test(url)) {
      url = `${window.location.protocol}//${url}`;
    }
    const err = VALIDATORS.default[TYPES.URL]({ value: url });
    if (!err) {
      return onSelect({ url });
    }
  };

  const onChange = ({ target: { value: v } }) => {
    setCurrentValue(v);
  };

  const onClick = () => {
    onEnter(currentValue);
  };

  return (
    <div className="url-video-modal__container">
      <SVGInline
        className="url-video-modal__image"
        svg={socialImg}
      />
      <p className="url-video-modal__title">Add Your URL Link...</p>
      <div className="url-video-modal__block">
        <div className="url-video-modal__input-block">
          <SVGInline
            className="url-video-modal__icon"
            svg={linkIcon}
          />
          <input
            type="text"
            value={currentValue}
            onChange={onChange}
            className="url-video-modal__input"
            placeholder="Paste the URL/Link to external video hosting (Youtube, Vimeo, ect)"
          />
        </div>
        <button
          onClick={onClick}
          className="url-video-modal__btn"
        >
          Add to timeline
        </button>
      </div>
    </div>
  );
};

export default UrlVideoModal;
