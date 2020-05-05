import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import mediaConstants from '../../../lib/constants/media';

import useUserStore from '../../hooks/useUserStore';
import useMediaStore from '../../hooks/useMediaStore';

import plusIcon from '../../../public/static/svgImages/plus-circle.svg';

const Content = () => {
  const [isDisabledUpload, setIsDisabledUpload] = useState();
  const { isSuperAdmin } = useUserStore();
  const {
    uploadMedia,
    storeAsset,
  } = useMediaStore();

  // === Drag and Drop ===
  const onDrop = (acceptedFiles) => {
    const elements = [];
    const elementsIds = [];

    setIsDisabledUpload(true);
    Promise.all(acceptedFiles.map(async data => {
      const asset = await uploadMedia({ data });
      const item = await storeAsset(asset, activeTab);
      const fileExtension = item.url.match(/\.[0-9a-z]{1,5}$/)[0];
      elements.push(item);
      elementsIds.push(item._id);
      return fileExtension;
    })).then(fileExtension => {
      const extension = fileExtension[fileExtension.length - 1];

      Object.keys(tabItems).forEach((item, i) => {
        tabItems[item].formats.forEach(format => {
          if (format === extension) {
            setActiveTab(Object.keys(tabItems)[i]);
          } else {
            setItems([
              ...elements,
              ...items,
            ]);
            setUploadedItems([
              ...uploadedItems,
              ...elementsIds,
            ]);
          }
        });
      });
    }).catch(err => showError(err.message))
      .finally(() => setIsDisabledUpload(false));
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
          <input {...getInputProps()} disabled={isDisabledUpload} />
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
