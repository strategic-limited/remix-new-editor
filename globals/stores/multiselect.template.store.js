import { action, observable } from 'mobx';
import Bb from 'bluebird';
import _ from 'lodash';

import { entities } from '../../lib/constants/templateGenerator';
import { recompressProject, removeVideos, setOptions } from '../../lib/utils/popcorn-helper';
import { POPCORN_ELEMENT_TYPES } from '../../lib/constants/popcorn';
import { MAX_ZINDEX } from '../../lib/constants/project';
import { generateUid } from '../../lib/lottie/utils';
// import { MEDIA_TYPES } from '../../lib/constants/popcorn';
// import Bb from 'bluebird';
// import { POPCORN_ELEMENT_TYPES } from '../../lib/constants/popcorn';
// import { MAX_DURATION, SANTISECOND } from '../../lib/constants/project';
// import { showError } from '../../lib/services/alertService';

const elements = {
  [entities.NICHE_SCRIPT]: 'selectedNiche',
  [entities.OVERLAY]: 'selectedOverlay',
  [entities.VIDEO]: 'selectedVideo',
};

export default class MultiselectTemplateStore {
  constructor(props) {
    this.projectStore = props.projectStore;
    this.userStore = props.userStore;
  }

  selectedVideo = observable.map();

  @observable selectedNiche = null;

  @observable selectedOverlay = null;

  @observable isModify = false;

  @action
  toggleElement = (entity, value) => {
    this.isModify = true;
    switch (entity) {
      case entities.VIDEO:
        if (this.selectedVideo.has(value._id)) {
          this.selectedVideo.delete(value._id);
        } else {
          this.selectedVideo.set(value._id, value);
        }
        return;
      default: {
        const elementName = elements[entity];
        if (elementName) {
          this[elementName] = value;
        }
      }
    }
  }

  addElements = async () => {
    const selectedVideoSize = this.selectedVideo.size;
    if (!selectedVideoSize || !this.selectedNiche) {
      return;
    }
    const projectData = JSON.parse(this.selectedNiche.project.data);
    removeVideos(projectData);
    // todo check overlay if not then not need 1
    const layersCount = projectData.media[0].tracks.length;
    const promises = [];
    this.selectedVideo.forEach((video) => {
      promises.push(setOptions(video, POPCORN_ELEMENT_TYPES.SEQUENCER));
    });
    await Bb.all(promises);

    let newDuration = 0;
    const layerId = `${generateUid()}`;
    const overlayLayerId = `${generateUid()}`;
    const zindex = MAX_ZINDEX - layersCount;
    const trackEvents = [];
    const overlayProject = this.selectedOverlay && JSON.parse(this.selectedOverlay.project.data);
    const overlay = overlayProject && overlayProject.media[0].tracks[0].trackEvents[0];
    const overlayDuration = overlayProject.media[0].duration;
    const halfLength = overlayDuration / 2;
    const overlays = [];

    console.info([...this.selectedVideo.keys()].pop());
    const lastVideoId = [...this.selectedVideo.keys()].pop();
    this.selectedVideo.forEach((video, key) => {
      if (video.hasError) {
        return;
      }
      const start = newDuration || 0;
      const end = start + video.duration;
      const videoId = `${generateUid()}`;
      newDuration += video.duration;
      const popcornOptions = {
        duration: video.duration,
        start,
        end,
        zindex,
        id: videoId,
        source: video.source,
        fallback: '',
        denied: false,
        from: 0,
        title: video.title,
        type: video.type,
        hidden: false,
        target: 'video-container',
        mobile: true,
        width: 100,
        height: 100,
        top: 0,
        left: 0,
        volume: 100,
        mute: false,
        audioFadeIn: 0,
        audioFadeOut: 0,
        blendMode: 'normal',
        contentType: 'video',
        fill: false,
        in: 0,
        is360: false,
        kind: 'video',
        opacity: 100,
      };
      trackEvents.push({
        type: 'sequencer',
        track: layerId,
        name: videoId,
        id: videoId,
        popcornOptions,
      });
      if (lastVideoId !== key) {
        const overlayStart = end - halfLength;
        const overlayId = `${generateUid()}`;
        const overlayOptions = {
          ...overlay.popcornOptions,
          start: end - halfLength,
          end: overlayStart + overlayDuration,
          id: overlayId,
        };
        overlays.push({
          type: 'json-transition',
          track: overlayLayerId,
          name: overlayId,
          id: overlayId,
          popcornOptions: overlayOptions,
        });
      }
    });
    projectData.media[0].tracks.push({
      name: `Layer ${layersCount}`,
      id: layerId,
      order: layersCount,
      trackEvents,
    });
    projectData.media[0].tracks.forEach((track) => {
      track.order += 1;
      track.defaultName = `Layer ${track.order}`;
      const elementZindex = MAX_ZINDEX - track.order;
      track.trackEvents.forEach(element => {
        element.popcornOptions.zindex = elementZindex;
      });
    });
    console.info(overlays);
    projectData.media[0].tracks.push({
      name: 'Layer 0',
      id: overlayLayerId,
      order: 0,
      trackEvents: overlays,
    });

    this.isModify = false;
    recompressProject(projectData, newDuration, true);
    return this.projectStore.fillItem(JSON.stringify(projectData));
    // update item
    // add duration
    // update video
    // add overlays
    // Pexels.duration
    // Pixabay: duration
    // https://github.com/caffco/get-video-duration
  };
}
