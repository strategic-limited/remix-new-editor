import { action, observable } from 'mobx';
import { emitter, emitterActions } from '../../lib/mitt/emitter';

export default class TimelineStore {
  constructor(props) {
    this.projectStore = props.projectStore;

    emitter.on(emitterActions.ARRAY_DELETE, () => {
      this.timelineSelectedItems.forEach(id => {
        this.projectStore.removeElement(id);
      });
    });
  }

  @observable timelineSelectedItems = [];

  @observable copiedItem = null;

  @observable activeRow = null;

  @observable timeOnClick = null;

  @observable contextMenu = {
    posX: 0,
    posY: 0,
    isClickOnRow: true,
    isOpen: false,
    buttons: [],
  };

  @action
  setTimelineSelectedItems = (ids = []) => {
    this.timelineSelectedItems = ids;
  };

  @action
  setCopiedItem = id => {
    if (id) {
      this.copiedItem = id;
    }
  };

  @action
  setActiveRow = track => {
    if (track) {
      this.activeRow = track;
    }
  };

  @action
  setTimeOnClick = time => {
    this.timeOnClick = time;
  };

  @action
  setContextMenu = (data = {}) => {
    this.contextMenu = { ...this.contextMenu, ...data };
  };

  @action
  pasteElement = () => {
    if (!this.copiedItem) {
      return null;
    }
    const currentElement = this.projectStore.getElementById(this.copiedItem);
    const itemDuration = currentElement.popcornOptions.end
      - currentElement.popcornOptions.start;
    this.projectStore.addElement({
      ...currentElement.popcornOptions,
      type: currentElement.type,
      track: this.activeRow || null,
      blendMode: null,
      opacity: null,
      id: null,
      start: this.timeOnClick || null,
      end: this.timeOnClick ? this.timeOnClick + itemDuration : null,
    });
    this.setContextMenu({ isOpen: false });
  };
}
