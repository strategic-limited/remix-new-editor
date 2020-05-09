import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import { Waypoint } from 'react-waypoint';

import mediaConstants from '../../../lib/constants/media';
import { SAVE_STICKER_MODAL } from '../../../lib/constants/modals';
import { showError } from '../../../lib/services/alertService';
import { perPage } from '../../../lib/constants/library';

import useUserStore from '../../hooks/useUserStore';
import useMediaStore from '../../hooks/useMediaStore';
import useModalStore from '../../hooks/useModalStore';
import useUIStore from '../../hooks/useUIStore';

import plusIcon from '../../../public/static/svgImages/plus-circle.svg';

import ContentItem from './ContentItem';
import LottieItem from './LottieItem';

const Content = () => {
  const [isDisabledUpload, setIsDisabledUpload] = useState();
  const [items, setItems] = useState([]);
  const [uploadedItems, setUploadedItems] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isFirstFetch, setIsFirstFetch] = useState(true);
  const [newLottieElements, setNewLottieElements] = useState(null);

  const [filesToUpload, setFilesToUpload] = useState();
  const [isReadyToDeploy, setIsReadyToDeploy] = useState(false);

  const { secondaryWindowType: activeTab } = useUIStore();
  const { openModal } = useModalStore();
  const { isSuperAdmin } = useUserStore();
  const {
    uploadMedia,
    getJsonAssets,
    jsonAsset,
    jsonItemsForDelete,
    setJsonItemsForDelete,
    deleteJson,
  } = useMediaStore();

  useEffect(() => {
    if (filesToUpload) {
      setIsReadyToDeploy(true);
    }
    if (!isReadyToDeploy && filesToUpload) {
      const elements = [];
      const elementsIds = [];
      Promise.all(filesToUpload.map(async data => {
        const assetJson = await uploadMedia({ data: data.data });

        const previewFile = await fetch(data.preview)
          .then(res => res.blob())
          .then(blob => new File([blob], data.data.name, { type: 'image/png' }))

        const assetPreview = await uploadMedia({ data: previewFile });

        const item = await jsonAsset({ data: assetJson.url, preview: assetPreview.url }, activeTab);
        elements.push(item);
        elementsIds.push(item._id);
      }))
        .then(() => {
          setItems([
            ...elements,
            ...items,
          ]);
          setUploadedItems([
            ...uploadedItems,
            ...elementsIds,
          ]);
        })
        .catch(e => showError(e.message))
        .finally(() => {
          setIsDisabledUpload(false);
          setNewLottieElements(null);
          setIsReadyToDeploy(false);
        });
    }
  }, [filesToUpload]);

  useEffect(() => () => {
    if (jsonItemsForDelete.length) {
      bulkDeleteItems(true);
    }
  }, []);

  useEffect(() => {
    setIsFirstFetch(true);
    setItems([]);
    if (jsonItemsForDelete.length) {
      bulkDeleteItems();
    } else {
      fetchItems(activeTab);
    }
  }, [activeTab]);

  const fetchItems = async (currentTab) => {
    if (!currentTab && isFirstFetch) {
      return;
    }

    let currentPage = 0;
    let uploaded = [];

    if (currentTab) {
      setPageNumber(1);
      setUploadedItems([]);
      currentPage = 1;
    } else {
      currentPage = pageNumber + 1;
      setPageNumber(pageNumber + 1);
      uploaded = uploadedItems;
    }

    try {
      const data = await getJsonAssets(activeTab, currentPage, { _id: { $nin: uploaded } });

      if (data.length) {
        if (currentTab) {
          setItems(data);
          setIsFirstFetch(false);
          // Loading new items when scrolling
        } else {
          setItems([
            ...items,
            ...data,
          ]);
        }
      }
      setHasMore(data && data.length === perPage);
    } catch (e) {
      showError('An error occurred while loading items');
    }
  };

  const onDelete = (id) => {
    const newArr = items.filter(item => item._id !== id);
    setJsonItemsForDelete(id);
    setItems(newArr);
  };

  const bulkDeleteItems = (unmount) => {
    deleteJson()
      .then(() => {
        if (!unmount) {
          setItems([]);
        }
      })
      .then(() => {
        if (!unmount) {
          fetchItems(activeTab);
        }
      })
      .catch(e => showError(`Error while deleting items, ${e}`));
  };

  // ToDo
  //  1. Получить acceptedFiles (push to state)
  //  2. Для каждого acceptedFiles достать preview
  //  3. Сформировать объект для отправки - uploadMedia
  //  4. Отправить по очереди
  //  5. jsonAsset
  //  6. Поправить madia-upload

  const onDrop = files => {
    setIsDisabledUpload(true);
    setNewLottieElements(files);
  };

  // === Drag and Drop ===
  const onDropOld = (acceptedFiles) => {
    const elements = [];
    const elementsIds = [];

    setIsDisabledUpload(true);
    Promise.all(acceptedFiles.map(async data => {
      const asset = await uploadMedia({ data });
      const item = await jsonAsset(asset, activeTab);
      elements.push(item);
      elementsIds.push(item._id);

      // openModal(SAVE_STICKER_MODAL, { asset, saveSticker });
      //
      // async function saveSticker(kind) {
      //   await jsonAsset({ url: asset.url, preview: asset.preview }, kind);
      // }
    }))
      .then(() => {
        setItems([
          ...elements,
          ...items,
        ]);
        setUploadedItems([
          ...uploadedItems,
          ...elementsIds,
        ]);
      })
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

      {newLottieElements && newLottieElements.length && (
        <LottieItem
          items={newLottieElements}
          setFilesToUpload={setFilesToUpload}
          isReadyToDeploy={isReadyToDeploy}
        />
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
      { hasMore && <Waypoint bottomOffset="3%" onEnter={() => fetchItems()} /> }
    </div>
  );
};

export default Content;
