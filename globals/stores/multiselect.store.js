import { action, observable } from 'mobx';
import { Promise } from 'bluebird';
import { MEDIA_TYPES, SEQUENCER } from '../../lib/constants/popcorn';
import { ASSET_TYPES } from '../../lib/constants/media';

// const Bb = require('bluebird');

export default class MultiselectStore {
  constructor(props) {
    this.projectStore = props.projectStore;
    this.userStore = props.userStore;
    this.maps = {
      [ASSET_TYPES.IMAGE]: this.selectedImages,
      [ASSET_TYPES.VIDEO]: this.selectedVideos,
      [ASSET_TYPES.AUDIO]: this.selectedAudios,
      [ASSET_TYPES.VOICE]: this.selectedAudios,
      [ASSET_TYPES.PERSONALIZED_VOICE]: this.selectedPersonalizedVoice,
    };
  }

  @observable selectedImages = new Map();

  @observable selectedVideos = new Map();

  @observable selectedAudios = new Map();

  @observable selectedPersonalizedVoice = new Map();


  @action
  addSelectedElement = (item) => {
    const currentMap = this.maps[item.kind];
    if (!currentMap) {
      return;
    }
    currentMap.set(item._id, item);
  }

  @action
  deleteSelectedElement = (item) => {
    const currentMap = this.maps[item.kind];
    if (!currentMap) {
      return;
    }
    currentMap.delete(item._id);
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
    const currentMap = this.maps[item.kind];
    if (!currentMap) {
      return;
    }
    currentMap.has(item._id);
  };

  toArray = (collection) => {
    const arr = [];
    collection.forEach(value => {
      arr.push(value);
    });
    return arr;
  }

  addItemOneByOne = (selectedCollection) => {
    let end;
    Promise.map(selectedCollection.values(), (async item => {
      item.src = item.src || item.url;
      item.type = MEDIA_TYPES[item.kind.toUpperCase()];
      let fileMeta;
      if (item.type === SEQUENCER && !item.duration) {
        const source = (item.extra && item.extra.source) || [item.url];
        const fileDuration = (item.extra && item.extra.duration) || null;
        try {
          fileMeta = await this.projectStore
            .mediaTypeDetector
            .getMetadata(source[0], null, fileDuration,
              this.userStore.video360Enabled);
        } catch (e) {
          console.error(e);
        }
      }
      item.duration = item.duration || fileMeta?.duration || 5;
      if (end) {
        item.start = end + 0.01;
      }
      end = (item?.start || 0) + item.duration;
      return this.projectStore.addElement(item);
    })).catch(e => console.error(e));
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
