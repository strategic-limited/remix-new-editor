export const TWO_KEYS_EVENT_REMOVE = 'remove';

export const twoKeysEvent = ({ action, callBack, codes = [] }) => {
  const pressed = new Set();

  const actionFunc = event => {
    pressed.add(event.keyCode);

    // Are all of the keys pressed?
    // eslint-disable-next-line no-restricted-syntax
    for (const code of codes) {
      if (!pressed.has(code)) {
        return;
      }
    }
    event.preventDefault();
    pressed.clear();
    callBack();
  };

  const pressedDelete = event => {
    pressed.delete(event.keyCode);
  };

  if (action && action === TWO_KEYS_EVENT_REMOVE) {
    document.removeEventListener('keydown', actionFunc);
    document.removeEventListener('keyup', pressedDelete);
  } else {
    document.addEventListener('keydown', actionFunc);
    document.addEventListener('keyup', pressedDelete);
  }
};
