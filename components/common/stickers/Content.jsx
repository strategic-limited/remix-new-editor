import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import mediaConstants from '../../../lib/constants/media';
import { SAVE_STICKER_MODAL } from '../../../lib/constants/modals';
import { showError } from '../../../lib/services/alertService';

import useUserStore from '../../hooks/useUserStore';
import useMediaStore from '../../hooks/useMediaStore';
import useModalStore from '../../hooks/useModalStore';
import useUIStore from '../../hooks/useUIStore';

import plusIcon from '../../../public/static/svgImages/plus-circle.svg';

import ContentItem from './ContentItem';

const Content = () => {
  const [isDisabledUpload, setIsDisabledUpload] = useState();
  const [items, setItems] = useState([]);

  const { secondaryWindowType: activeTab } = useUIStore();
  const { openModal } = useModalStore();
  const { isSuperAdmin } = useUserStore();
  const { uploadMedia, getJsonAssets, jsonAsset, jsonItemsForDelete, setJsonItemsForDelete, deleteJson } = useMediaStore();

  useEffect(() => {
    getJsonAssets()
      .then(itemsData => setItems(itemsData))
      .catch(e => showError(e.message));
    return () => {
      if (jsonItemsForDelete.length) {
        deleteJson();
      }
    };
  }, []);

  useEffect(() => {
    if (jsonItemsForDelete.length) {
      deleteJson();
    }
  }, [activeTab]);

  const onDelete = (id) => {
    const newArr = items.filter(item => item._id !== id);
    setJsonItemsForDelete(id);
    setItems(newArr);
  };

  // === Drag and Drop ===
  const onDrop = (acceptedFiles) => {
    setIsDisabledUpload(true);
    Promise.all(acceptedFiles.map(async data => {
      const asset = await uploadMedia({ data });
      await jsonAsset(asset, 'stickers');
      getJsonAssets()
        .then(itemsData => setItems(itemsData))
        .catch(e => showError(e.message));
      // openModal(SAVE_STICKER_MODAL, { asset, saveSticker });

      // async function saveSticker(kind) {
      //   await jsonAsset({ url: asset.url, preview: asset.preview }, kind);
      // }
    }))
      .catch(e => showError(e.message))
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
      {
        items.map(item => (
          <ContentItem
            key={item._id}
            item={item}
            onDelete={onDelete}
          />
        ))
      }
    </div>
  );
};

export default Content;
