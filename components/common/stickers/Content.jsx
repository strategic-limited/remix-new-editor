import React from 'react';
import { useDropzone } from 'react-dropzone';

import useUserStore from '../../hooks/useUserStore';
// import mediaConstants from '../../../lib/constants/media';

const Content = () => {
  const { isSuperAdmin } = useUserStore();

  // const { getRootProps, getInputProps, isDragActive } = useDropzone({
  //   accept: mediaConstants.ACCEPTED_MEDIA_TYPES,
  //   onDrop,
  //   disabled: false,
  // });

  return (
    <div className="stickers-content">
      {isSuperAdmin && <div className="stickers-content__item"></div>}
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
      <div className="stickers-content__item"></div>
    </div>
  );
};

export default Content;
