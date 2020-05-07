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

import plusIcon from '../../../public/static/svgImages/plus-circle.svg';
import trashIcon from '../../../public/static/svgImages/trash.svg';
import addIcon from '../../../public/static/svgImages/add-white.svg';

import ContentItem from './ContentItem';

const Content = () => {
  const [isDisabledUpload, setIsDisabledUpload] = useState();
  const [items, setItems] = useState([]);

  const { openModal } = useModalStore();
  const { isSuperAdmin } = useUserStore();
  const { uploadMedia, getJsonAssets, jsonAsset, deleteJson } = useMediaStore();

  useEffect(() => {
    getJsonAssets()
      .then(itemsData => setItems(itemsData))
      .catch(e => showError(e.message));
  }, []);

  // === Drag and Drop ===
  const onDrop = (acceptedFiles) => {
    setIsDisabledUpload(true);
    Promise.all(acceptedFiles.map(async data => {
      const asset = await uploadMedia({ data });
      openModal(SAVE_STICKER_MODAL, { asset, saveSticker });

      async function saveSticker(kind) {
        await jsonAsset({ url: asset.url, preview: asset.preview }, kind);
        getJsonAssets()
          .then(itemsData => setItems(itemsData))
          .catch(e => showError(e.message));
      }
    }))
      .catch(e => showError(e.message));
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: mediaConstants.JSON_CONTENT_TYPE,
    onDrop,
    disabled: false,
  });

  const onDelete = (id) => {
    deleteJson(id);
  };

  const onSelect = (item) => {
    console.log(item);
  };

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
      {
        items.map(item => (
          <div className="stickers-content__item" key={item._id}>
            <ContentItem url={item.data} />
            {
              isSuperAdmin ? (
                <div className="stickers-content__actions">
                  <button className="stickers-content__delete" onClick={() => onDelete(item._id)}>
                    <SVGInline
                      className="stickers-content__icon"
                      svg={trashIcon}
                    />
                  </button>
                  <button className="stickers-content__append" onClick={() => onSelect(item)}>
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
        ))
      }
    </div>
  );
};

export default Content;
