/* eslint-disable no-underscore-dangle,no-new-func */

import * as popcornConstants from '../../../constants/popcorn';
import { TIME } from '../../../constants/forms';
import { addDeleteListener, emitter, emitterActions, removeDeleteListener, selectItem } from '../../../mitt/emitter';
import { draggableResizable, removeHandleElements } from '../../helpers';
import blendModeConstants from '../../../constants/blendMode';
import { off } from '../../../utils/popcorn-helper';

function isSafari() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.indexOf('safari') !== -1) {
    return ua.indexOf('chrome') === -1;
  }
  return false;
}

((Popcorn) => {
  function getDefaultOptionValue(key) {
    const { options } = Popcorn.manifest[popcornConstants.POPCORN_ELEMENT_TYPES.COMBINED];
    if (options && options[key]) {
      return options[key].default;
    }
    return null;
  }

  function buildScripts(options) {
    if (!options.scripts) {
      options.scripts = {};

      Object.keys(options._natives.manifest.options.scripts).forEach((key) => {
        options.scripts[key] = '';
      });
    } else {
      options.scripts._compiled = options.scripts._compiled || {};

      Object.keys(options._natives.manifest.options.scripts).forEach((key) => {
        /* jslint evil: true */
        const fn = new Function('options', options.scripts[key]);
        options.scripts._compiled[key] = () => (fn.apply(fn, [{
          event: options,
        }]));
      });
    }
  }

  Popcorn.plugin('combined', {
    manifest: {
      options: {
        [popcornConstants.START]: {
          type: TIME,
          label: 'Start',
          default: 0,
          className: 'input-loop-start',
        },
        [popcornConstants.END]: {
          type: TIME,
          label: 'End',
          default: 0,
          className: 'input-loop-end',
        },
        [popcornConstants.BLEND_MODE]: {
          default: blendModeConstants.normal.value,
          hidden: true,
        },
        [popcornConstants.OPACITY]: {
          default: 100,
          hidden: true,
        },
        [popcornConstants.LEFT]: {
          type: 'number',
          label: 'Left',
          default: 25,
          hidden: true,
        },
        [popcornConstants.TOP]: {
          type: 'number',
          label: 'Top',
          default: 0,
          hidden: true,
        },
        [popcornConstants.WIDTH]: {
          type: 'number',
          label: 'Width',
          default: 50,
          hidden: true,
        },
        [popcornConstants.HEIGHT]: {
          type: 'number',
          label: 'Height',
          default: 25,
          hidden: true,
        },
        [popcornConstants.ZINDEX]: {
          default: 1000,
          hidden: true,
        },
      },
    },
    _setup(options) {
      const _target = Popcorn.dom.find(options.target);
      let container = null;
      container = document.createElement('div');

      container.style.position = 'absolute';
      container.style.mixBlendMode = options[popcornConstants.BLEND_MODE]
        || getDefaultOptionValue(popcornConstants.BLEND_MODE);
      container.style.opacity = options[popcornConstants.OPACITY] !== undefined
        ? `${options[popcornConstants.OPACITY]}%` : `${getDefaultOptionValue(popcornConstants.OPACITY)}%`;
      container.classList.add('popcorn-combined');
      container.style.left = options.left !== undefined ? `${options.left}%` : `${getDefaultOptionValue(popcornConstants.LEFT)}%`;
      container.style.top = options.top !== undefined ? `${options.top}%` : `${getDefaultOptionValue(popcornConstants.TOP)}%`;
      container.style.width = options.width !== undefined ? `${options.width}%` : `${getDefaultOptionValue(popcornConstants.WIDTH)}%`;
      container.style.height = options.height !== undefined ? `${options.height}%` : `${getDefaultOptionValue(popcornConstants.HEIGHT)}%`;
      container.style.zIndex = options.zindex !== undefined
        ? +options.zindex : getDefaultOptionValue(popcornConstants.ZINDEX);

      container.style.border = "1px solid green";

      container.setAttribute('tabIndex', -1);

      container.classList.add('off');
      options._container = container;

      removeDeleteListener(options._container, options.id);
      addDeleteListener(options._container, options.id);

      options._container.addEventListener('click', (event) => {
        event.stopPropagation();
        selectItem(event, options.id);
      });

      emitter.on(emitterActions.SELECT, id => {
        const isSelected = id === options.id;
        if (options && options._container) {
          options._container.classList[isSelected ? 'add' : 'remove']('active');
        }

        if (isSelected) {
          draggableResizable({ ...options, _container: options._container }, null, { ratio: 'preserve' });
        } else {
          removeHandleElements(options._container);
        }
      });

      if (_target) {
        _target.appendChild(container);
        Object.keys(options.items).forEach(keyType => {
          options.items[keyType].forEach(item => {
            item._natives._setup.bind(this, { ...item, combined: true, target: container })();
          });
        });
      }

      buildScripts(options);
    },
    start(event, options) {
      if (!isSafari()) {
        const container = options._container;

        if (container) {
          container.classList.add('on');
          container.classList.remove('off');
        }
      } else {
        setTimeout(() => {
          const container = options._container;

          if (container) {
            container.classList.add('on');
            container.classList.remove('off');
          }
        }, 430);
      }
    },
    end(event, options) {
      off(options._container);
      if (!isSafari()) {
        buildScripts(options);
        if (options.scripts && options.scripts._compiled && options.scripts._compiled.onEnd) {
          options.scripts._compiled.onEnd();
        }
      } else {
        setTimeout(() => {
          buildScripts(options);
          if (options.scripts && options.scripts._compiled && options.scripts._compiled.onEnd) {
            options.scripts._compiled.onEnd();
          }
        }, 430);
      }
    },
    frame() {
    },
    _teardown() {
    },
  });
})(window.Popcorn);

// _setup: function() {
//   const div = body.createElement('div');
//   LtContainer = popcorn.lt.setup({ ...options, combined: true, target: div});
//   txtContainer = popcorn.text.setup({ ...options, combined: true, target: div});
// },
//
// if (options.depended && !options.combined) {
//   return;
// }
