export const OBSERVED_ACTIONS = {
  ADD_ELEMENT: 'addElement',
  REMOVE_ELEMENT: 'removeElement',
  UPDATE_ELEMENT: 'findAndUpdate',
  SET_ELEMENT_OPTIONS: 'setElementOptions',
  ADD_LAYER: 'addLayer',
  REMOVE_LAYER: 'removeLayer',
  EDIT_LAYER: 'editLayer',
  SET_BLEND_MODE: 'setBlendMode',
  UPDATE_ELEMENT_FROM_TIMELINE: 'updateElementFromTimeline',
  // UPDATE_TIME: 'updateTime',
  // ADD_ELEMENT_TO_A_PROJECT: 'addElementToProject',
  // ATTACH: 'attach',
  // RELEASE_ELEMENT: 'releaseElement',// rem active el id
  // CHANGE_RADIO_BUTTON: 'changeRadioButton',
  // EDIT_ELEMENT: 'editElement',//set act el id
  // ADD_RETARGET_FORM: 'addRetargetForm',
};

export const EXCEPTIONS = {
  [OBSERVED_ACTIONS.UPDATE_ELEMENT]: {
    argumentIndex: 1,
    checkObject: true,
    notObserverFields: ['caretOffset', 'urlCaretOffset'],
  },
};
export const NUMBER_OF_STEPS = 50;
