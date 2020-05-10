import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import { Waypoint } from 'react-waypoint';

import mediaConstants from '../../../lib/constants/media';
import { showError } from '../../../lib/services/alertService';
import { perPage } from '../../../lib/constants/library';
import { MEDIA_TYPES } from '../../../lib/constants/popcorn';

import useUserStore from '../../hooks/useUserStore';
import useMediaStore from '../../hooks/useMediaStore';
import useUIStore from '../../hooks/useUIStore';
import useProjectStore from '../../hooks/useProjectStore';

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
  const { addElement } = useProjectStore();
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
          .then(blob => new File([blob], data.data.name, { type: 'image/png' }));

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

  // === Drag and Drop ===
  const onDrop = files => {
    setIsDisabledUpload(true);
    setNewLottieElements(files);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: mediaConstants.JSON_CONTENT_TYPE,
    onDrop,
    disabled: false,
  });

  const onSelect = async (item) => {
    item.src = item.data;
    item.type = MEDIA_TYPES.LOTTIE_JSON;
    await addElement(item);
  };

  const onDelete = (id) => {
    const newArr = items.filter(item => item._id !== id);
    setJsonItemsForDelete(id);
    setItems(newArr);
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
          <input {...getInputProps()} disabled={isDisabledUpload} />
          <SVGInline
            className="stickers-item-plus"
            svg={plusIcon}
            cleanup={['plus']}
          />
          {newLottieElements && newLottieElements.length > 0 && (
            <LottieItem
              items={newLottieElements}
              setFilesToUpload={setFilesToUpload}
              isReadyToDeploy={isReadyToDeploy}
            />
          )}
        </div>
      )}

      {
        items.map(item => (
          <ContentItem
            key={item._id}
            item={item}
            onDelete={onDelete}
            onSelect={onSelect}
          />
        ))
      }
      { hasMore && <Waypoint bottomOffset="3%" onEnter={() => fetchItems()} /> }
    </div>
  );
};

export default Content;
