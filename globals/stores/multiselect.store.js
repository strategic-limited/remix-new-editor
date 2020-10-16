import { action, observable } from 'mobx';
import { MEDIA_TYPES } from '../../lib/constants/popcorn';
import { ASSET_TYPES } from '../../lib/constants/media';

export default class MultiselectStore {
  constructor(props) {
    this.projectStore = props.projectStore;
  }

  @observable selectedImages = new Map();

  @observable selectedVideos = new Map();

  @observable selectedAudios = new Map();

  @observable selectedPersonalizedVoice = new Map();

  @action
  addSelectedElement = (item) => {
    switch (item.kind) {
      case ASSET_TYPES.IMAGE:
        this.selectedImages.set(item._id, item);
        break;
      case ASSET_TYPES.VIDEO:
        this.selectedVideos.set(item._id, item);
        break;
      case ASSET_TYPES.AUDIO:
        this.selectedAudios.set(item._id, item);
        break;
      case ASSET_TYPES.VOICE:
        this.selectedAudios.set(item._id, item);
        break;
      case ASSET_TYPES.PERSONALIZED_VOICE:
        this.selectedPersonalizedVoice.set(item._id, item);
        break;
      default:
        break;
    }
  }

  @action
  deleteSelectedElement = (item) => {
    switch (item.kind) {
      case ASSET_TYPES.IMAGE:
        this.selectedImages.delete(item._id);
        break;
      case ASSET_TYPES.VIDEO:
        this.selectedVideos.delete(item._id);
        break;
      case ASSET_TYPES.AUDIO:
        this.selectedAudios.delete(item._id);
        break;
      case ASSET_TYPES.VOICE:
        this.selectedAudios.delete(item._id);
        break;
      case ASSET_TYPES.PERSONALIZED_VOICE:
        this.selectedPersonalizedVoice.delete(item._id);
        break;
      default:
        break;
    }
  }

  @action
  clearAllSelectedItems = () => {
    this.selectedImages.clear();
    this.selectedVideos.clear();
    this.selectedAudios.clear();
    this.selectedPersonalizedVoice.clear();
  }

  @action
  isItemPresent = (item) => {
    switch (item.kind) {
      case ASSET_TYPES.IMAGE:
        return this.selectedImages.has(item._id);
      case ASSET_TYPES.VIDEO:
        return this.selectedVideos.has(item._id);
      case ASSET_TYPES.AUDIO:
        return this.selectedAudios.has(item._id);
      case ASSET_TYPES.VOICE:
        return this.selectedAudios.has(item._id);
      case ASSET_TYPES.PERSONALIZED_VOICE:
        return this.selectedPersonalizedVoice.has(item._id);
      default:
        break;
    }
  };

  addItemOneByOne = async (selectedCollection) => {
    // eslint-disable-next-line no-restricted-syntax
    for (const item of selectedCollection.values()) {
      item.src = item.src || item.url;
      item.type = MEDIA_TYPES[item.kind.toUpperCase()];
      // eslint-disable-next-line no-await-in-loop
      await this.projectStore.addElement(item);
    }
  }

  @action
  addAllSelectedItems = async () => {
    if (this.selectedVideos.size) {
      await this.addItemOneByOne(this.selectedVideos);
    }
    if (this.selectedImages.size) {
      await this.addItemOneByOne(this.selectedImages);
    }
    if (this.selectedAudios.size) {
      await this.addItemOneByOne(this.selectedAudios);
    }
    if (this.selectedPersonalizedVoice.size) {
      await this.addItemOneByOne(this.selectedPersonalizedVoice);
    }
  }
}
