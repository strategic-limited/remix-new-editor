import React, { Fragment, useState } from 'react';
import SVGInline from 'react-svg-inline';

import useProjectStore from '../hooks/useProjectStore';

import * as VALIDATORS from '../../lib/validators';
import { URL_RULE } from '../../lib/constants/regExps';
import { TYPES } from '../../lib/constants/validator';
import { ENTER_KEY } from '../../lib/constants/keyCodes';
import { MEDIA_TYPES } from '../../lib/constants/popcorn';
import { ASSET_TYPES } from '../../lib/constants/media';

import linkIcon from '../../public/static/svgImages/link.svg';

const UrlVideoModal = () => {
  const [currentValue, setCurrentValue] = useState('');
  const [isLoading, setIsLoading] = useState('');
  const [error, setError] = useState('');

  const onSelect = async (item) => {
    if (isLoading) {
      return;
    }
    item.src = item.src || item.url;
    item.type = MEDIA_TYPES.VIDEO;
    item.kind = ASSET_TYPES.VIDEO;

    setIsLoading(true);
    try {
      await useProjectStore.addElement(item);
    } catch (e) {
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  const onEnter = (url) => {
    if (url && !URL_RULE.test(url)) {
      url = `${window.location.protocol}//${url}`;
    }
    const err = VALIDATORS.default[TYPES.URL]({ value: url });
    if (!err) {
      onSelect({ url });
    }
  };

  const onChange = ({ target: { value: v } }) => {
    setCurrentValue(v);
  };

  const onClick = (e) => {
    if (e.which === ENTER_KEY) {
      e.preventDefault();
      onEnter(currentValue);
    }
  };

  return (
    <Fragment>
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
    </Fragment>
  );
};

export default UrlVideoModal;
