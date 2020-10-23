import { action, observable } from 'mobx';
import Bb from 'bluebird';
import React from 'react';
import { MEDIA_TYPES, POPCORN_ELEMENT_TYPES, SEQUENCER } from '../../lib/constants/popcorn';
import { MAX_DURATION, SANTISECOND } from '../../lib/constants/project';
import { ASSET_TYPES } from '../../lib/constants/media';
import { LIBRARY_TABS } from '../../lib/constants/library';
import AudioPreview from '../../components/common/library/AudioPreview';

const maps = {
  IMAGE: 'selectedImages',
  VIDEO: 'selectedVideos',
  AUDIO: 'selectedAudios',
  // it's not need. we have only audio, video and images
  // [ASSET_TYPES.VOICE]: this.selectedAudios,
  // [ASSET_TYPES.PERSONALIZED_VOICE]: this.selectedPersonalizedVoice,
};

export default class MultiselectStore {
  constructor(props) {
    this.projectStore = props.projectStore;
    this.userStore = props.userStore;
  }

  @observable selectedImages = new Map();

  @observable selectedVideos = new Map();

  @observable selectedAudios = new Map();

  @observable selectedPersonalizedVoice = new Map();

  setOptions = async (item, type) => {
    switch (type) {
      case POPCORN_ELEMENT_TYPES.SEQUENCER: {
        const source = (item.extra && item.extra.source) || [item.url];
        const fileDuration = (item.extra && item.extra.duration) || null;
        try {
          const fileMeta = await this.projectStore
            .mediaTypeDetector
            .getMetadata(source[0], item.kind === 'AUDIO' ? 'audio' : 'video', fileDuration,
              this.userStore.video360Enabled);
          item.duration = fileMeta.duration === Infinity ? 5 : fileMeta.duration;
          item.fileMeta = fileMeta;
          return item;
        } catch (e) {
          // throw e;
          item.hasError = true;
          console.error(e);
          return;
        }
      }
      default: {
        item.duration = 5;
        return item;
      }
    }
  };

  @action
  addSelectedElement = async (item) => {
    const mapKey = maps[item.kind];
    const currentMap = this[mapKey];
    if (!currentMap) {
      return;
    }
    currentMap.set(item._id || item.id || item.source, item);
  };

  @action
  getElementsWithNewOptions = (kind, end = 0, track) => {
    const mapKey = maps[kind];
    const selectedCollection = this[mapKey];
    const elemets = [];
    selectedCollection.forEach((item) => {
      if (item.hasError) {
        // todo i think we need add message for user
        return;
      }
      if (end * SANTISECOND >= MAX_DURATION) {
        // todo i think we need add message for user
        return;
      }
      item.track = track;
      if (!end) {
        item.start = 0;
      } else {
        item.start = end + 0.01;
      }
      let newEnd = item.start + (item.duration || 5);
      newEnd = newEnd * SANTISECOND >= MAX_DURATION ? MAX_DURATION : newEnd;
      item.end = newEnd;
      ({ end } = item);
      elemets.push(item);
    });
    return elemets;
  };

  @action
  deleteSelectedElement = (item) => {
    const mapKey = maps[item.kind];
    const currentMap = this[mapKey];
    if (!currentMap) {
      return;
    }
    currentMap.delete(item._id || item.id || item.source);
  };

  @action
  clearAllSelectedItems = () => {
    this.selectedImages.clear();
    this.selectedVideos.clear();
    this.selectedAudios.clear();
    this.selectedPersonalizedVoice.clear();
  };

  @action
  isItemPresent = (item) => {
    const mapKey = maps[item.kind];
    const currentMap = this[mapKey];
    if (!currentMap) {
      return;
    }
    currentMap.has(item._id || item.id || item.source);
  };

  toArray = (collection) => {
    const arr = [];
    collection.forEach(value => {
      arr.push(value);
    });
    return arr;
  };

  // addItemOneByOne = (selectedCollection) => {
  //   let end;
  //   return Bb.all(Bb.map(selectedCollection.values(), (async item => {
  //     item.src = item.src || item.url;
  //     item.type = MEDIA_TYPES[item.kind.toUpperCase()];
  //     let fileMeta;
  //     if (item.type === SEQUENCER && !item.duration) {
  //       const source = (item.extra && item.extra.source) || [item.url];
  //       const fileDuration = (item.extra && item.extra.duration) || null;
  //       try {
  //         // todo move it
  //         fileMeta = await this.projectStore
  //           .mediaTypeDetector
  //           .getMetadata(source[0], null, fileDuration,
  //             this.userStore.video360Enabled);
  //       } catch (e) {
  //         console.error(e);
  //       }
  //     }
  //     item.duration = item.duration || fileMeta?.duration || 5;
  //     if (end) {
  //       item.start = end + 0.01;
  //     }
  //     end = (item?.start || 0) + item.duration;
  //     return this.projectStore.addElement(item);
  //   })).catch(e => console.error(e)));
  // }

  @action
  addAllSelectedItems = async () => {
    let maxEnd = 0;
    let selectedElements = [];
    let promises = [];
    if (this.selectedVideos.size) {
      promises = promises.concat(Bb
        .map(this.selectedVideos.values(), (item) => this.setOptions(item,
          POPCORN_ELEMENT_TYPES.SEQUENCER)));
    }
    if (this.selectedAudios.size) {
      promises = promises.concat(Bb
        .map(this.selectedVideos.values(), (item) => this.setOptions(item,
        POPCORN_ELEMENT_TYPES.SEQUENCER)));
    }
    //todo add try catch
    await Bb.all(promises);
    Object.entries(maps).forEach(([key, mapKey]) => {
      if (this[mapKey].size) {
        const { track, end } = this.projectStore.findLayerForType(key);
        const elements = this.getElementsWithNewOptions(key, end, track);
        if (selectedElements.length) {
          selectedElements = [...elements, ...selectedElements];
        } else {
          selectedElements = [...elements];
        }
        const lastElementEnd = elements[elements.length - 1].end;
        if (lastElementEnd > maxEnd) {
          maxEnd = lastElementEnd;
        }
      }
    });
    this.clearAllSelectedItems();
    return this.projectStore.createNewElements(selectedElements, maxEnd);
  }
}
