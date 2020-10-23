import CryptoJS from 'crypto-js';
import Provider from './Provider';
import { perPage as defaultPerPage } from '../../constants/library';
import { ASSET_TYPES } from '../../constants/media';

const supportedAssetTypes = {
  AUDIO: ASSET_TYPES.AUDIO,
};

export default class AudioblocksProvider extends Provider {
  // eslint-disable-next-line getter-return
  get requestPath() {
    const { audiosApiPath } = this.providerData;
    if (this.assetType === supportedAssetTypes.AUDIO) {
      return `/${audiosApiPath}`;
    }
  }

  buildUrl(options = {}) {
    const { EXPIRES, HMAC } = this.generateCredentials(this.providerData);
    const { perPage = defaultPerPage, query, page = 1 } = options;
    const urlParams = new URLSearchParams({
      page,
      num_results: perPage,
      APIKEY: this.providerData.apiKey,
      EXPIRES,
      HMAC,
    });

    if (query) {
      urlParams.append('keywords', query);
    }

    return `${this.requestPath}?${urlParams}`;
  }

  generateCredentials(data) {
    const EXPIRES = Math.floor(Date.now(data.dateStarted) / 1000) + 100;
    const HMAC = CryptoJS.enc.Hex.stringify(CryptoJS.HmacSHA256(data.audiosApiPath, `${data.apiToken}${EXPIRES}`));
    return { EXPIRES, HMAC };
  }

  buildRequestOptions() {
    return {};
  }

  prepareResults(response) {
    if (!response.info) {
      throw new Error('Wrong credentials!');
    }

    if (this.assetType === ASSET_TYPES.AUDIO) {
      return response.info.map(data => ({
        _id: data.id,
        url: data.preview_url,
        preview: data.thumbnail_url,
        type: data.type,
        title: data.title,
      }));
    }
  }
}
