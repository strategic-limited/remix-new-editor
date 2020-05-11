import { action, observable } from 'mobx';

import BaseStore from './base.store';
import mediaConsts from '../../lib/constants/media';
import { perPage } from '../../lib/constants/library';

export default class Media extends BaseStore {
  @observable libraryItemsForDelete = [];

  @observable presetsItemsForDelete = [];

  getAssets = async (assetType, page = 1, query = '', filter = {}) => {
    if (!filter.kind) {
      filter.kind = mediaConsts.ASSET_TYPES[assetType];
    }

    try {
      const data = await this.request(
        `/api/users/me/media-assets?perPage=${perPage}&page=${page}&q=${query}${filter ? `&filter=${JSON.stringify(filter)}` : ''}`,
        {
          method: 'GET',
          headers: {
            'on-behalf': this.currentUser.id,
          },
        });
      return data;
    } catch (e) {
      console.error(e);
    }
  };

  getPresets = async (assetType, page = 1, filter = {}) => {
    if (!filter.type) {
      filter.type = assetType;
    }

    try {
      const data = await this.request(
        `/api/presets?perPage=${perPage}&page=${page}${filter ? `&filter=${JSON.stringify(filter)}` : ''}`,
        {
          method: 'GET',
          headers: {
            'on-behalf': this.currentUser.id,
          },
        });
      return data;
    } catch (e) {
      throw new Error('An error occurred while loading items.');
    }
  };

  mergeMedia = async (videoSrc, audioSrc) => {
    try {
      await this.selfRequest(
        '/api/media/join', {
          method: 'POST',
          body: { videoSrc, audioSrc },
        });
    } catch (e) {
      console.error(e);
    }
  };

  renameAsset = async (item, title) => {
    const { _id } = item;
    try {
      await this.request(
        `/api/users/me/media-assets/${_id}`, {
          method: 'PATCH',
          body: { title },
          headers: {
            'on-behalf': this.currentUser.id,
          },
        });
      item.title = title;
    } catch (e) {
      console.error(e);
    }
  };

  storeAsset = async (item, type) => {
    let file;
    const extra = {};
    const kind = mediaConsts.ASSET_TYPES[type];
    if (kind === mediaConsts.ASSET_TYPES.VIDEO) {
      console.info('in');
      const source = [];
      if (item.hls) {
        source.push(item.hls);
      }
      if (item.dash) {
        source.push(item.dash);
      }
      if (item.url) {
        source.push(item.url);
      }
      if (source.length > 0) {
        // popcorn format
        extra.source = [`${source.join('|')}`];
      }
    }
    try {
      file = await this.request(
        '/api/users/me/media-assets', {
          method: 'POST',
          headers: {
            'on-behalf': this.currentUser.id,
          },
          body: {
            ...item,
            extra,
            kind,
          },
        });
    } catch (e) {
      console.error(e);
      return e;
    }
    return file;
  };

  @action
  setLibraryItemsForDelete = (id) => {
    if (id) {
      this.libraryItemsForDelete.push(id);
    } else {
      this.libraryItemsForDelete = [];
    }
  };

  @action
  deleteAsset = async () => {
    if (this.libraryItemsForDelete.length) {
      const promiseArr = this.libraryItemsForDelete.map(id => (
        this.request(
          `/api/users/me/media-assets/${id}`, {
            method: 'DELETE',
            headers: {
              'on-behalf': this.currentUser.id,
            },
          })
      ));
      return Promise.all(promiseArr).then(() => { this.libraryItemsForDelete = []; });
    } else {
      return Promise.resolve();
    }
  };

  @action
  setPresetsForDelete = (id) => {
    if (id) {
      this.presetsItemsForDelete.push(id);
    } else {
      this.presetsItemsForDelete = [];
    }
  };

  @action
  deletePreset = async () => {
    if (this.presetsItemsForDelete.length) {
      const promiseArr = this.presetsItemsForDelete.map(id => (
        this.request(
          `/api/presets/${id}`, {
            method: 'DELETE',
            headers: {
              'on-behalf': this.currentUser.id,
            },
          })
      ));
      return Promise.all(promiseArr).then(() => { this.presetsItemsForDelete = []; });
    } else {
      return Promise.resolve();
    }
  };

  uploadMedia = async ({ data, preview }) => {
    let asset;
    try {
      const headers = {};
      let body;

      if (typeof data === 'string') {
        body = { [data.includes('data:') ? 'dataUri' : 'srcUrl']: data };
      } else {
        const fd = new FormData();
        fd.append('media', data);
        if (preview) {
          fd.append('preview', preview);
        }
        body = fd;
      }

      if (!(body instanceof FormData) && body === Object(body)) {
        body = JSON.stringify(body);
        headers['Content-Type'] = 'application/json; charset=utf-8';
      }

      asset = await this.selfRequest(`/api/media${preview ? '?video_preview=true' : ''}`,
        {
          method: 'PUT',
          headers,
          body,
        },
      );
    } catch (e) {
      throw new Error(e.message);
    }
    return asset;
  };

  jsonAsset = async (item, kind) => {
    let asset;
    try {
      asset = await this.request('/api/presets',
        {
          method: 'POST',
          headers: {
            'on-behalf': this.currentUser.id,
          },
          body: {
            type: kind,
            data: item.data,
            preview: item.preview,
          },
        },
      );
    } catch (e) {
      console.error(e);
    }
    return asset;
  }
}
