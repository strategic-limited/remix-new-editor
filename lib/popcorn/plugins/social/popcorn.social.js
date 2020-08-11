/* eslint-disable space-in-parens,no-underscore-dangle,no-new-func,no-multi-assign,prefer-destructuring,no-var,vars-on-top,no-shadow,camelcase,block-scoped-var,no-use-before-define,no-plusplus,no-undef,max-len,no-throw-literal,no-unused-vars,global-require,import/no-dynamic-require,import/no-amd,radix */


import { INPUT, SELECT, TIME } from '../../../constants/forms';
import { DEFAULT_EMBED_COMMENT_URL, DEFAULT_HREF, DEFAULT_POST_URL, FB_PLUGINS } from '../../../constants/settings/social';
import { draggableResizable } from '../../helpers';
import {
  ALIGNMENT,
  BLEND_MODE,
  END,
  FIELD_TEXT,
  FONT_DECORATIONS,
  HEIGHT,
  HREF,
  LEFT,
  LINK_URL,
  POSITION,
  ROTATION, SCRIPTS,
  START,
  TOP,
  TYPE,
  URL,
  WIDTH, ZINDEX,
} from '../../../constants/popcorn';
import { addDeleteListener, emitter, emitterActions, removeDeleteListener, selectItem } from '../../../mitt/emitter';
import { wrapTokens } from '../../../utils/tokens-helper';
import { updateTrackEvent } from '../../../utils/popcorn-helper';

const fbDataProvider = require('../../utils/facebook-data-provider');

const updateFields = [
  START,
  END,
  TYPE,
  URL,
];

(function (Popcorn) {
  const urlRegex = /[\w-]+(\.[\w-]+)+([\w.,@?^=%&amp;:/~+#-]*[\w@?^=%&amp;/~+#-])?/;
  const vrPublisherAppId = '1728968890675795';

  function setAttributes(options) {
    const fbAttrs = FB_PLUGINS[options.type];
    const neededFbAttrs = Object.keys(fbAttrs);
    const defaultHrefs = [DEFAULT_HREF, DEFAULT_EMBED_COMMENT_URL, DEFAULT_POST_URL];
    const facebookDiv = options._facebookDiv;
    const attributes = facebookDiv && facebookDiv.attributes;
    const attributeNames = [];
    const oldHref = facebookDiv.getAttribute('data-href');
    const oldWidth = facebookDiv.getAttribute('data-width');
    const oldHeight = facebookDiv.getAttribute('data-height');
    const oldIncludeParent = facebookDiv.getAttribute('data-include-parent') || '';

    for (var i = 0; i < attributes.length; i++) {
      attributeNames.push(attributes[i].nodeName.replace('data-', ''));
    }

    Popcorn.forEach(fbAttrs, (value, key) => {
      const fbAttrs = FB_PLUGINS[options.type];
      const facebookDiv = options._facebookDiv;
      const target = options._target;
      let actualWidth;
      let fbWidth;
      let actualHeight;
      let fbHeight;

      if (key === 'width') {
        if (window.Butter) {
          actualWidth = options.editorWidth || fbAttrs.minWidth;
        } else {
          actualWidth = options[key] ? (options[key] * target.clientWidth) / 100
            : options.editorWidth || fbAttrs.minWidth;
        }

        fbWidth = Math.round(actualWidth).toString();
        return facebookDiv.setAttribute('data-width', fbWidth);
      }

      if (key === 'height' && options.type === 'fb-page') {
        if (window.Butter) {
          actualHeight = options.editorHeight || fbAttrs.minHeight;
        } else {
          actualHeight = options[key] ? (options[key] * target.clientHeight) / 100
            : options.editorHeight || fbAttrs.minHeight;
        }

        fbHeight = Math.round(actualHeight).toString();
        return facebookDiv.setAttribute('data-height', fbHeight);
      }

      facebookDiv.setAttribute(`data-${key}`, options[key] || value);
    });

    if (defaultHrefs.indexOf(options.href) !== -1) {
      facebookDiv.setAttribute('data-href', fbAttrs.href);
      options.href = fbAttrs.href;
    }

    const newWidth = options.editorWidth;
    const newHeight = options.editorHeight;
    const hrefChanged = (oldHref !== options.href);
    const typeChanged = !options._facebookDiv.classList.contains(options.type);
    const widthChanged = newWidth && (parseInt(oldWidth) !== newWidth);
    let heightChanged;
    const includeParentChanged = ((oldIncludeParent
      !== (options['include-parent'] && options['include-parent'].toString()) || ''));

    if (!typeChanged && (options.type === 'fb-page')) {
      heightChanged = newHeight && (parseInt(oldHeight) !== newHeight);
    }
    const somethingChanged = hrefChanged || typeChanged || widthChanged || heightChanged || includeParentChanged;

    if (typeChanged) {
      facebookDiv.setAttribute('class', options.type);

      // remove attributes we do not need
      Popcorn.forEach(attributeNames, (attribute) => {
        if (neededFbAttrs.indexOf(attribute) === -1) {
          facebookDiv.removeAttribute(`data-${attribute}`);
          delete options[attribute];
        }
      });
    }

    if (window.FB && somethingChanged) {
      window.fbAsyncInit();
    }

    // handle cases when FB has set different width or height

    if (widthChanged || typeChanged) {
      if (FB_PLUGINS[options.type].maxWidth && (newWidth > FB_PLUGINS[options.type].maxWidth)) {
        options._container.style.width = `${FB_PLUGINS[options.type].maxWidth}px`;
      }

      if (FB_PLUGINS[options.type].minWidth && (newWidth < FB_PLUGINS[options.type].minWidth)) {
        options._container.style.width = `${FB_PLUGINS[options.type].minWidth}px`;
      }
    }

    if (heightChanged || typeChanged) {
      if (FB_PLUGINS[options.type].maxHeight && (newHeight > FB_PLUGINS[options.type].maxHeight)) {
        options._container.style.height = `${FB_PLUGINS[options.type].maxHeight}px`;
      }

      if (FB_PLUGINS[options.type].minHeight && (newHeight < FB_PLUGINS[options.type].minHeight)) {
        options._container.style.height = `${FB_PLUGINS[options.type].minHeight}px`;
      }
    }

    const draggableHandle = options._container.querySelector('.ui-draggable-handle');
    if (draggableHandle) {
      draggableHandle.style.width = options._container.style.width;
      draggableHandle.style.height = options._container.style.height;
    }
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
        options.scripts._compiled[key] = function () {
          return fn.apply(fn, [{
            event: options,
          }]);
        };
      });
    }
  }

  // function createSocialDiv(element) {
  //   const link = document.createElement('div');
  //   link.classList.add('social-plugin-link');
  //   return link;
  // }

  const setDragggable = (options, cb) => {
    let config = {};
    if (options.fontDecorations
      && options.fontDecorations.responsive !== undefined
      && !options.fontDecorations.responsive) {
      config = { edges: { top: false, bottom: false } };
    }

    draggableResizable(options, cb, config);
  };


  Popcorn.plugin('social', () => ({
    _setup(options) {
      function toFillOptions(field) {
        if (options[field] !== undefined) {
          return options[field];
        } else {
          return options._natives.manifest.options[field] && options._natives.manifest.options[field].default;
        }
      }
      // /
      let target = Popcorn.dom.find(options.target);
      const container = document.createElement('div');
      const innerContainer = document.createElement('div');
      const innerDiv = document.createElement('div');
      // options.animation = options.animation || options._natives.manifest.options.animation.default;

      // only none (we not use it)
      // options.transition = options._natives.manifest.options.transition.default;
      const top = toFillOptions(TOP);
      // const shadowColor = options.shadowColor || DEFAULT_SHADOW_COLOR;
      // const backgroundColor = options.backgroundColor || DEFAULT_BACKGROUND_COLOR;
      // const strokeColor = options.strokeColor || DEFAULT_STROKE_COLOR;
      const rotation = toFillOptions(ROTATION);
      const context = this;
      const fontDecorations = toFillOptions(FONT_DECORATIONS);
      const alignment = toFillOptions(ALIGNMENT);
      const position = toFillOptions(POSITION);

      options.text = toFillOptions(FIELD_TEXT);
      options.fontDecorations = fontDecorations;

      options.left = toFillOptions(LEFT);
      options.height = toFillOptions(HEIGHT);
      options.width = toFillOptions(WIDTH);
      options.top = toFillOptions(TOP);
      options.linkUrl = toFillOptions(LINK_URL);
      options.alignment = toFillOptions(ALIGNMENT);
      options.htmlText = wrapTokens(options.text);
      options.htmlUrl = wrapTokens(options.linkUrl);
      options._context = context;

      if (!target) {
        target = this.media.parentNode;
      }

      if (!options.start) {
        options.start = 0.01;
      }

      removeDeleteListener(container, options.id);
      addDeleteListener(container, options.id);

      container.addEventListener('click', (event) => {
        event.stopPropagation();
        selectItem(event, options.id);
      });

      emitter.on(emitterActions.SELECT, id => {
        const isSelected = id === options.id;
        if (options && options._container) {
          options._container.classList[isSelected ? 'add' : 'remove']('active');
        }

        if (isSelected) {
          draggableResizable({ ...options, container: options._container }, null, { ratio: 'preserve' });
        }
      });

      options._target = target;
      container.style.position = 'absolute';
      container.style.transform = `rotate(${rotation}deg)`;
      container.style['-webkit-transform'] = `rotate(${rotation}deg)`;
      container.style['-moz-transform'] = `rotate(${rotation}deg)`;
      container.style['-ms-transform'] = `rotate(${rotation}deg)`;
      container.style.mixBlendMode = options[BLEND_MODE]
        || getDefaultOptionValue(BLEND_MODE);

      //
      container.classList.add('social-plugin-div');
      options._facebookDiv = document.createElement('div');
      container.appendChild(options._facebookDiv);
      container.id = `facebookDiv-${Popcorn.guid()}`;
      container.style.width = '100%';
      container.style.height = '100%';
      container.style.display = 'flex';
      container.style['align-items'] = 'flex-start';

      // innerSpan inside innerDiv is to allow zindex from layers to work properly.
      // if you mess with this code, make sure to check for zindex issues.
      innerContainer.appendChild(innerDiv);
      container.appendChild(innerContainer);
      target.appendChild(container);

      // Add transition class
      // There is a special case where popup has to be added to the innerSpan,
      // not the outer container.

      // _transitionContainer

      options._container = container;

      options._container.classList.add('off');

      // if (options.animation.idle) {
      //   options._container.classList.add('animated');
      //   // only for idle
      //   options._container.classList.add('infinite');
      //   options._container.classList.add(options.animation.idle.type);
      // }

      // Handle all custom fonts/styling

      // /
      let containerDiv;
      let videoContainerDiv;
      let offsetLeft;

      // if (!options._container) {
      //   options._container = document.createElement('div');
      //   options._container.classList.add('social-plugin-div');
      //
      //   options._container.style.display = 'none';
      // }

      options.href = options.href || FB_PLUGINS[options.type].href;

      if (target) {
        target.appendChild(options._container);
        options._target = target;
      }


      setAttributes(options);
      options._container.style.position = 'absolute';
      options._container.style.top = options._container.style.top || (`${options.top}%`);
      options._container.style.zIndex = options.zindex;

      // facebook script requires a div named fb-root
      if (!document.getElementById('fb-root')) {
        const fbRoot = document.createElement('div');
        fbRoot.setAttribute('id', 'fb-root');
        document.body.appendChild(fbRoot);
      }

      // if (!window.Butter) {
      //   containerDiv = options._container;
      //   videoContainerDiv = options._target;
      //   offsetLeft = (options.left * videoContainerDiv.clientWidth) / 100;
      //
      //   // in embed left spacing is set relatively #container
      //   options._container.style.left = `${offsetLeft + videoContainerDiv.offsetLeft}px`;
      // } else {
      options._container.style.left = options._container.style.left || (`${options.left}%`);
      // }

      options.toString = function () {
        if (options.type) {
          return FB_PLUGINS[options.type].title;
        }

        return 'Social Plugin';
      };

      if (!window.FB) {
        fbDataProvider.init(vrPublisherAppId);
      }

      buildScripts(options);
    },
    /**
         * @member facebook
         * The start function will be executed when the currentTime
         * of the video reaches the start time provided by the
         * options variable
         */
    start(event, options) {
      options._container.style.display = '';

      buildScripts(options);
      if (options.scripts && options.scripts._compiled && options.scripts._compiled.onStart) {
        options.scripts._compiled.onStart();
      }
    },
    /**
         * @member facebook
         * The end function will be executed when the currentTime
         * of the video reaches the end time provided by the
         * options variable
         */
    end(event, options) {
      options._container.style.display = 'none';

      buildScripts(options);
      if (options.scripts && options.scripts._compiled && options.scripts._compiled.onEnd) {
        options.scripts._compiled.onEnd();
      }
    },
    _update(trackEvent, options) {
      trackEvent = updateTrackEvent(updateFields, trackEvent, options);
    },
    _teardown(options) {
      const target = document.getElementById(options.target);

      if (target) {
        target.removeChild(options._container);
      }
    },
  }),
  {
    about: {
      name: 'Popcorn Social Plugin',
      version: '0.1',
      author: 'Eugenia Rakhmatova: @mstmustisnt',
      website: 'digistrats.com',
    },
    defaultOptions: FB_PLUGINS,
    displayName: 'Pause',
    options: {
      [TYPE]: {
        elem: INPUT,
        type: SELECT,
        items: [{ value: 'fb-like', label: 'Like button' },
          { value: 'fb-comments', label: 'Comments' },
          { value: 'fb-page', label: 'Page' },
          { value: 'fb-comment-embed', label: 'Embedded comments' },
          { value: 'fb-post', label: 'Embedded posts' },
        ],
        label: 'Plugin type',
        default: 'fb-like',
      },
      target: {
        hidden: true,
      },
      [START]: {
        elem: INPUT,
        type: TIME,
        label: 'Start',
        units: 'seconds',
      },
      [END]: {
        elem: INPUT,
        type: TIME,
        label: 'End',
        units: 'seconds',
      },
      // optional parameters:
      [HREF]: {
        elem: INPUT,
        type: INPUT,
        validation: urlRegex,
        label: 'URL',
      },
      'include-parent': {
        elem: 'input',
        type: 'checkbox',
        optional: true,
        label: 'Include parent comment',
        hidden: true,
      },
      [WIDTH]: {
        elem: 'input',
        type: 'number',
        label: 'Width',
        hidden: true,
        optional: true,
        units: '%',
      },
      [HEIGHT]: {
        elem: 'input',
        type: 'number',
        label: 'Height',
        hidden: true,
        optional: true,
        units: '%',
      },
      editorWidth: {
        elem: 'input',
        type: 'number',
        label: 'Width',
        hidden: true,
        optional: true,
        units: 'px',
      },
      editorHeight: {
        elem: 'input',
        type: 'number',
        label: 'Height',
        hidden: true,
        optional: true,
        units: 'px',
      },
      [ZINDEX]: {
        hidden: true,
      },
      [TOP]: {
        elem: 'input',
        type: 'number',
        label: 'Top',
        default: 0,
        hidden: true,
      },
      [LEFT]: {
        elem: 'input',
        type: 'number',
        label: 'Left',
        default: 0,
        hidden: true,
      },
      [SCRIPTS]: {
        onStart: '',
        onEnd: '',
        hidden: true,
      },
    },
  });
}(Popcorn));
