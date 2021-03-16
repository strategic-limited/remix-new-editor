import { action, observable } from 'mobx';
// import { MEDIA_TYPES } from '../../lib/constants/popcorn';
// import Bb from 'bluebird';
// import { POPCORN_ELEMENT_TYPES } from '../../lib/constants/popcorn';
// import { MAX_DURATION, SANTISECOND } from '../../lib/constants/project';
// import { showError } from '../../lib/services/alertService';

export default class MultiselectTemplateStore {
  constructor(props) {
    this.projectStore = props.projectStore;
    this.userStore = props.userStore;
  }

  @observable selectedVideo = new Map();

  @observable selectedNiche = null;

  @observable selectedOverlay = null;

  @observable emptyCollectionGenerator = true;

  @observable selectedIds = [];

  addToArrayId = (id) => this.selectedIds.push(id);

  deleteFromArrayId = (id) => (this.selectedIds.filter(item => item !== id));

  addNicheScript = (id) => {
    if (this.selectedNiche !== id) {
      this.selectedNiche = id;
    } else {
      this.selectedNiche = null;
    }
  };

  addOverlay = (id) => {
    if (this.selectedOverlay !== id) {
      this.selectedOverlay = id;
    } else {
      this.selectedOverlay = null;
    }
  };

  @action
  isCollectionsEmpty = () => {
    // if (this.selectedImages.size
    //   || this.selectedAudios.size
    //   || this.selectedVideos.size) {
    //   return false;
    // }
    // return true;
  };

  @action
  clearAllSelectedItems = () => {
    // this.selectedImages.clear();
    // this.selectedVideos.clear();
    // this.selectedAudios.clear();
    // this.selectedItemsId = [];
    // this.emptyCollections = true;
  };

  @action
  isItemInCollection = (item) => this.selectedVideo.has(item._id || item.id || item.source);

  @action
  deleteItemFromCollection = (item) => {
    this.selectedVideo.delete(item._id || item.id || item.source);
    this.selectedIds = this.deleteFromArrayId(item._id);
  };

  @action
  addToVideoCollection = async (item) => {
    this.selectedVideo.set(item._id || item.id || item.source, item);
    this.addToArrayId(item._id);
  };
}
