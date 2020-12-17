/* eslint-disable no-underscore-dangle,no-new-func */

import * as popcornConstants from '../../../constants/popcorn';
import { TIME } from '../../../constants/forms';

((Popcorn) => {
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
      },
    },
    _setup(options) {
      let _container = null;
      _container = document.createElement('div');
      options._container = _container;

      buildScripts(options);
    },
    start() {
    },
    end() {
    },
    frame() {
    },
    _teardown() {
    },
  });
})(window.Popcorn);
