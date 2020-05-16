import { observable, action, reaction } from 'mobx';
import { WINDOW_TYPES, TOOLBARS } from '../../lib/constants/ui';
import { POPCORN_ELEMENT_TYPES } from '../../lib/constants/popcorn';

export default class UIStore {
  constructor(props) {
    this.projectStore = props.projectStore;
    reaction(
      () => this.projectStore.activeElementId,
      () => {
        if (this.projectStore.activeElementId && this.projectStore.element
          && Object.values(POPCORN_ELEMENT_TYPES).includes(this.projectStore.element.type)) {
          this.secondaryWindowType = WINDOW_TYPES.SETTING;
        } else if (this.projectStore.activeElementId
          && this.projectStore.retarget
          && this.projectStore.retarget.showedForm) {
          this.secondaryWindowType = WINDOW_TYPES.SETTING;
        } else {
          this.secondaryWindowType = null;
        }
      },
    );
    reaction(
      () => this.projectStore.retarget,
      () => {
        if (this.projectStore.retarget.showedForm) {
          this.secondaryWindowType = WINDOW_TYPES.SETTING;
        } else {
          this.secondaryWindowType = null;
        }
      },
    );
  }

  // window switching logic
  @observable radioButtonTop = false;

  @observable radioButtonBottom = false;

  @observable checkboxLeft = false;

  @observable checkboxRight = false;

  @observable isExpand = true;

  @action
  closeAllWindows = () => {
    this.radioButtonTop = false;
    this.radioButtonBottom = false;
    this.checkboxLeft = false;
    this.checkboxRight = false;
    this.toggleIsExpand(true);
  };

  // window switching logic

  @observable toolbarItem = {
    id: null,
    options: {},
  };

  @observable projectStore = {};

  @observable secondaryWindowType = null;

  @observable wideWindow = false;

  @observable firstWindowType = null;

  @observable hasGuidLines = false;

  @observable updateElementInLibrary = null;

  @action
  setGuideLines = (value = false) => {
    this.hasGuidLines = value;
  };

  @action
  setUpdateElementInLibrary = (value = null) => {
    this.updateElementInLibrary = value;
  };

  @action
  setLibraryType = (type) => {
    this.toggleRightBlock();
    this.secondaryWindowType = type;
  };

  @action
  openStickers = (type) => {
    this.secondaryWindowType = type;
  };

  @action
  openLowerThird = (tab = WINDOW_TYPES.LOWER_THIRDS) => {
    this.secondaryWindowType = tab;
  }

  @action
  openSettings = () => {
    this.secondaryWindowType = WINDOW_TYPES.SETTING;
  };

  @action
  closeSecondaryWindow = () => {
    this.secondaryWindowType = null;
  };

  @action
  openAnimation = () => {
    this.secondaryWindowType = WINDOW_TYPES.ANIMATION;
  };

  @action
  toggleLeftBlock = (isOpen = true) => {
    this.checkboxLeft = isOpen;
  };

  @action
  toggleRightBlock = (isOpen = true) => {
    this.checkboxRight = isOpen;
  };

  @action
  toggleIsExpand = (value = true) => {
    this.isExpand = value;
  };

  @action
  changeRadioButton = (value) => {
    this.toggleIsExpand(false);

    if (value === 'top') {
      this.radioButtonTop = true;
      this.radioButtonBottom = false;
      this.checkboxLeft = true;
    } else {
      this.radioButtonBottom = true;
      this.checkboxLeft = true;
      this.radioButtonTop = false;
      this.setLibraryType(null);
      this.checkboxRight = false;
    }
  };

  @action
  openMediaButton = (type) => {
    this.radioButtonTop = true;
    this.radioButtonBottom = false;
    this.setLibraryType(type);
  };

  @action
  setToolbarItem = (id, options = {}) => {
    this.toolbarItem = { id, options };
  };

  @action
  showProducePanel = (options) => {
    this.setLibraryType(null, true);
    this.setToolbarItem(TOOLBARS.PRODUCE, options);
  };

  @action
  setSecondaryWindowType = (type) => {
    this.secondaryWindowType = type;
  }

  @action
  setInitialView = () => {
    this.setLibraryType(null);
    this.setToolbarItem(TOOLBARS.ELEMENTS);
  };
}
