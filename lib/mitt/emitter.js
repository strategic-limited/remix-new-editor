import mitt from 'mitt';

const emitter = mitt();
const emitterActions = {
  DELETE: 'Delete',
  SELECT: 'mousedown',
};

const deleteItem = (e, id) => {
  if (e.key === emitterActions.DELETE) {
    emitter.emit(emitterActions.DELETE, id);
  }
};

const selectItem = (e, id) => {

  if (e.type === emitterActions.SELECT) {
    emitter.emit(emitterActions.SELECT, id);
  }
};

const addDeleteListener = (container, id) => {
  container.addEventListener('keydown', e => deleteItem(e, id));
};

const removeDeleteListener = (container, id) => {
  container.removeEventListener('keydown', e => deleteItem(e, id));
};

const addSelectListener = (container, id, options) => {
  container.addEventListener('mousedown', e => selectItem(e, id), options);
};

const removeSelectListener = (container, id) => {
  container.removeEventListener('mousedown', e => selectItem(e, id));
};

export {
  emitter,
  addDeleteListener,
  removeDeleteListener,
  addSelectListener,
  removeSelectListener,
  emitterActions,
};
