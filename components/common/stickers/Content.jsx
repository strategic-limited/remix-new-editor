import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import mediaConstants from '../../../lib/constants/media';
import { SAVE_STICKER_MODAL } from '../../../lib/constants/modals';
import { showError, showSuccess } from '../../../lib/services/alertService';

import useUserStore from '../../hooks/useUserStore';
import useMediaStore from '../../hooks/useMediaStore';
import useModalStore from '../../hooks/useModalStore';

import plusIcon from '../../../public/static/svgImages/plus-circle.svg';

const Content = () => {
  const [isDisabledUpload, setIsDisabledUpload] = useState();
  const { openModal } = useModalStore();
  const { isSuperAdmin } = useUserStore();
  const {
    uploadMedia,
    storeAsset,
    jsonAsset,
  } = useMediaStore();

  // === Drag and Drop ===
  const onDrop = (acceptedFiles) => {
    const elements = [];
    const elementsIds = [];

    setIsDisabledUpload(true);
    Promise.all(acceptedFiles.map(async data => {
      const asset = await uploadMedia({ data });
      openModal(SAVE_STICKER_MODAL, asset);

      // const fileExtension = item.url.match(/\.[0-9a-z]{1,5}$/)[0];
      // elements.push(item);
      // elementsIds.push(item._id);
      // return fileExtension;
    }))
      .catch(e => showError(e.message));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: mediaConstants.JSON_CONTENT_TYPE,
    onDrop,
    disabled: false,
  });

  return (
    <div className="stickers-content">
      {isSuperAdmin && (
        <div
          {...getRootProps()}
          className={classnames(
            'stickers-content__item stickers-content__add',
            {
              'stickers-content__add--active': isDragActive,
              'stickers-content__add--disabled': isDisabledUpload,
            },
          )}
        >
          <input {...getInputProps()} disabled={isDisabledUpload} multiple={false} />
          <SVGInline
            className="stickers-item-plus"
            svg={plusIcon}
            cleanup={['plus']}
          />
        </div>
      )}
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
