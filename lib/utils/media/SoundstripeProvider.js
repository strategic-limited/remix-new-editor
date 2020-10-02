import Provider from './Provider';
import { perPage as defaultPerPage } from '../../constants/library';
import { ASSET_TYPES } from '../../constants/media';

export default class SoundstripeProvider extends Provider {
  get requestPath() {
    const { audiosApiPath } = this.providerData;

    if (this.assetType === ASSET_TYPES.AUDIO) {
      return `/${audiosApiPath}`;
    } else {
      return `/${audiosApiPath}`;
    }
  }

  buildUrl(options = {}) {
    const { query, perPage = defaultPerPage, page = 1 } = options;
    const urlParams = new URLSearchParams({
      page,
      per_page: perPage,
      key: this.providerData.apiKey,
    });

    if (query) {
      urlParams.append('q', query);
    }

    return `${this.requestPath}?${urlParams}`;
  }

  buildRequestOptions() {
    // reset passed options
    return {};
  }

  getAudio(data) {
    if (data.included.length) {
      return data.included[1].attributes.versions.mp3;
    }

    return data.included[1].attributes.versions.mp3;
  }

  prepareResults(response) {
    if (!response.hits) {
      throw new Error('Wrong credentials!');
    }

    if (this.assetType === ASSET_TYPES.AUDIO) {
      return response.hits.map(data => ({
        _id: data.id,
        url: data.included[1].attributes.versions.mp3,
        preview: data.included[0].attributes.image,
        type: data.included[1].attributes.vocalDegree,
        title: data.included[0].attributes.name,
      }));
    } else {
      return response.hits.map(data => ({
        _id: data.id,
        url: this.getAudio(data),
        notExternal: true,
        preview: data.included[0].attributes.image,
      }));
    }
  }
}
