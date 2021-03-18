import { action, observable } from 'mobx';
import { entities } from '../../lib/constants/templateGenerator';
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

  @action
  toggleElement = (entity, value) => {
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

  addElements = () => {
    if (!this.selectedVideo.size() || !this.selectedNiche) {
      return;
    }
    let sequencerElement = null;
// update item
    //add duration
    // update video
    // add overlays
    // Pexels.duration
    // Pixabay: duration
    // https://github.com/caffco/get-video-duration
  };
}
