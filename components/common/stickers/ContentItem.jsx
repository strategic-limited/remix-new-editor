import React, { useState, useEffect } from 'react';
import { useAsync } from 'react-async-hook';

import PropTypes from '../../../lib/PropTypes';
import { isValidJsonUrl } from '../../../lib/popcorn/helpers';
import { loadUrl } from '../../../lib/requestCreator';

import Lottie from '../../../lib/lottie/Lottie';

const fetchAnimation = async (url) => new Promise((resolve, reject) => {
  if (url.indexOf('https') === -1) {
    url = url.replace('http', 'https');
  }

  if (isValidJsonUrl(url)) {
    resolve(url);
  } else {
    reject(new Error('Not correct URL'));
  }
}).then(loadUrl);

const ContentItem = ({ url, isStopped }) => {
  const [image, setImage] = useState(null);

  const { result: animation } = useAsync(fetchAnimation, [url]);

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

  return (
    <>
      {image && (
        <Lottie
          options={defaultOptions}
          isStopped={isStopped}
          width="90%"
          height="90%"
        />
      )}
    </>
  );
};

ContentItem.propTypes = {
  url: PropTypes.string.isRequired,
  isStopped: PropTypes.bool,
};

export default ContentItem;
