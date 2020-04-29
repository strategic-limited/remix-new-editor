// TODO: Refactor this to fit our needs!
/* eslint-disable no-underscore-dangle,no-new-func */
// PLUGIN: videoTransition

import { extendObservable } from 'mobx';
// import isEqual from 'lodash/isEqual';
import transitions from 'gl-transitions';
// import createTransition from 'gl-transition';
// import createTexture from 'gl-texture2d';


import {
  // addClass,
  // removeClass,
  on,
  off,
} from '../../helpers';
import {
  // OFF,
  // ON,
  // URL,
  // LEFT,
  // TOP,
  // WIDTH,
  // HEIGHT,
  ZINDEX,
  POPCORN_ELEMENT_TYPES, KIND, FROM, TO, FROM_URL, TO_URL,
} from '../../../constants/popcorn';
import { addDeleteListener, removeDeleteListener } from '../../../mitt/emitter';

((Popcorn) => {
  function getDefaultOptionValue(key) {
    const { options } = Popcorn.manifest[POPCORN_ELEMENT_TYPES.JSON_ANIMATION];
    if (options && options[key]) {
      return options[key].default;
    }
    return null;
  }

  function setContainer(options) {
    const container = document.createElement('div');

    container.style.position = 'absolute';
    container.style.left = 0;
    container.style.top = 0;
    container.style.width = '100%';
    container.style.height = '100%';
    container.style.zIndex = options.zindex || getDefaultOptionValue.call(ZINDEX);

    container.classList.add('video-transition');
    container.setAttribute('id', options.id);

    options._container = container;
  }

  function setContextListeners(/* options */) {
    this.on('play', () => {
      // const { _container } = options;
      // if (animation && !timeInRange.call(this, options)) {
      //   removeClass(_container, ON);
      //   addClass(_container, OFF);
      // } else {
      //   removeClass(_container, OFF);
      //   addClass(_container, ON);
      // }
    });

    this.on('seeking', () => {
      // const { animation, _container } = options;
      //
      // if (timeInRange.call(this, options)) {
      //   addClass(_container, ON);
      //   removeClass(_container, OFF);
      //   if (animation) {
      //     if (animation.pause) {
      //       animation.pause();
      //     }
      //     gotoIdlePosition(animation);
      //   }
      // } else {
      //   addClass(options._container, OFF);
      //   removeClass(options._container, ON);
      // }
    });

    this.on('elementSelected', (/* event */) => {
      // const { element } = event;
      // if (options._container) {
      //   options._container.classList[element === options ? 'add' : 'remove']('active');
      // }
      // if (element.id === options.id) {
      //   draggableResizable(options, { draggable: true, resizable: true });
      // }
    });
  }

  function setCanvas(options) {
    const { _target: target } = options;
    const { offsetWidth, offsetHeight, style: { marginTop, marginLeft } } = target;

    const canvas = document.createElement('canvas');
    canvas.setAttribute('crossOrigin', 'anonymous');
    canvas.setAttribute('id', 'video-canvas');
    canvas.setAttribute('width', '100%');
    canvas.setAttribute('height', '100%');
    canvas.style.boxSizing = 'border-box';
    canvas.style.position = 'absolute';
    canvas.style.top = 0;
    canvas.style.left = 0;
    canvas.style.zIndex = 1000;
    canvas.setAttribute('width', offsetWidth - (2 * marginLeft));
    canvas.setAttribute('height', offsetHeight - (2 * marginTop));

    options._canvas = canvas;
    target.appendChild(canvas);
  }

  // TODO: fix CORS
  // const loadImage = src => new Promise((resolve, reject) => {
  //   const img = new Image();
  //   img.setAttribute('crossOrigin', '');
  //   img.onload = () => resolve(img);
  //   img.onerror = reject;
  //   img.onabort = reject;
  //   img.src = src;
  // });

  // async function makeTransition(options) {
  //   const { imageFrom, imageTo, _canvas: canvas, kind } = options;
  //
  //   try {
  //     const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  //     gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  //     const buffer = gl.createBuffer();
  //     gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  //     gl.bufferData(
  //       gl.ARRAY_BUFFER,
  //       new Float32Array([-1, -1, -1, 4, 4, -1]), // see a-big-triangle
  //       gl.STATIC_DRAW,
  //     );
  //     gl.viewport(0, 0, canvas.width, canvas.height);
  //
  //     const from = createTexture(gl, imageFrom);
  //     from.minFilter = gl.LINEAR;
  //     from.magFilter = gl.LINEAR;
  //
  //     const to = createTexture(gl, imageTo);
  //     to.minFilter = gl.LINEAR;
  //     to.magFilter = gl.LINEAR;
  //
  //     const transition = createTransition(gl, transitions.find(t => t.name === kind));
  //     // https://github.com/gl-transitions/gl-transitions/blob/master/transitions/cube.glsl
  //
  //     // animates forever!
  //     const loop = (t) => {
  //       requestAnimationFrame(loop);
  //       transition.draw(
  //         (t / 1000) % 1,
  //         from,
  //         to,
  //         canvas.width,
  //         canvas.height,
  //         { persp: 1.5, unzoom: 0.6 },
  //       );
  //     };
  //     requestAnimationFrame(loop);
  //   } catch (e) {
  //     console.log(e);
  //   }
  // }

  Popcorn.plugin(POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION, {
    manifest: {
      about: {
        name: 'Popcorn Video Transition Plugin',
        version: '0.1',
        author: 'dbaranoff',
      },
      options: {
        [KIND]: {
          type: 'select',
          label: 'Select the type of transition',
          items: transitions.map(i => ({ value: i.name, label: i.name })),
          default: '',
        },
        [FROM]: {
          type: 'input',
          label: 'Transition from element:',
          url: '',
          default: '',
          readOnly: true,
        },
        [TO]: {
          type: 'input',
          label: 'Transition to element:',
          url: '',
          default: '',
          readOnly: true,
        },
        [FROM_URL]: {
          url: '',
          default: '',
          hidden: true,
        },
        [TO_URL]: {
          url: '',
          default: '',
          hidden: true,
        },
        [ZINDEX]: {
          default: 1000,
          hidden: true,
        },
      },
    },

    async _setup(options) {
      let target = Popcorn.dom.find(options.target);
      if (!target) {
        target = this.media.parentNode;
      }
      options._target = target;

      const context = this;
      options._context = context;

      setContainer(options);

      setContextListeners.call(context, options);

      options._container.addEventListener('click', (event) => {
        event.stopPropagation();
        context.emit('elementSelected', {
          element: options,
        });
      });

      removeDeleteListener(options._container, options.id);
      addDeleteListener(options._container, options.id);

      // TODO: fix CORS
      // let imageFrom;
      // let imageTo;
      // try {
      //   if (options.fromUrl && options.toUrl) {
      //     [imageFrom, imageTo] = await Promise.all([
      //       loadImage(options.fromUrl),
      //       loadImage(options.toUrl),
      //     ]);
      //   }
      // } catch (e) {
      //   console.log(e);
      // }

      setCanvas(options);

      extendObservable(options, {
        from: options.from,
        to: options.to,
        fromUrl: options.fromUrl,
        toUrl: options.toUrl,
        kind: options.kind,
        start: options.start,
        end: options.end,
        // imageFrom, // TODO: fix CORS
        // imageTo, // TODO: fix CORS
      });

      off(options._container);
      target.appendChild(options._container);
    },

    start(event, options) {
      const { _container } = options;
      on(_container);
      // TODO: fix CORS
      // makeTransition(options);
    },

    end(/* event, */ options) {
      const { _container } = options;
      off(_container);
    },

    async _update(trackEvent, options) {
      if (options.from !== undefined && options.from !== trackEvent.from) {
        trackEvent.from = options.from;
      }

      if (options.to !== undefined && options.to !== trackEvent.to) {
        trackEvent.to = options.to;
      }

      if (options.fromUrl !== undefined && options.fromUrl !== trackEvent.fromUrl) {
        trackEvent.fromUrl = options.fromUrl;
        // trackEvent.imageFrom = loadImage(trackEvent.fromUrl);
      }

      if (options.toUrl !== undefined && options.toUrl !== trackEvent.toUrl) {
        trackEvent.toUrl = options.toUrl;
        // trackEvent.imageTo = loadImage(trackEvent.toUrl);
      }

      if (options.kind !== undefined && options.kind !== trackEvent.kind) {
        trackEvent.kind = options.kind;
      }

      if (options.start !== undefined && options.start !== trackEvent.start) {
        trackEvent.start = options.start;
      }

      if (options.end !== undefined && options.end !== trackEvent.end) {
        trackEvent.end = options.end;
      }

      if (options.zindex !== undefined && options.zindex !== trackEvent.zindex) {
        trackEvent.zindex = options.zindex;
        trackEvent._container.style.zIndex = +trackEvent.zindex;
      }

      trackEvent._container.style.zIndex = +trackEvent.zindex;
    },

    _teardown(options) {
      if (options._target) {
        options._target.removeChild(options._container);
      }
    },
  });
})(window.Popcorn, window.jQuery);


// const resp = {
//   template: { whiteLabel: '5a9007349ab52100041dac27', roles: [] },
//   contentType: 'application/x-popcorn',
//   locale: 'en_US',
//   title: 'transitions-test',
//   description: '',
//   ratio: { height: 9, width: 16 },
//   thumbnail: '',
//   author: '5a9007349ab52100041dac25',
//   published: false,
//   tags: [],
//   linkedFbPages: [],
//   likes: [],
//   reports: [],
//   remixedFrom: null,
//   createdAt: '2020-04-26T12:52:46.527Z',
//   updatedAt: '2020-04-26T12:52:46.527Z',
//   deletedAt: null,
//   archived: false,
//   project: {
//     _id: '5ea5841e65a8922c538f97e1',
//     make: '5ea5841e88a5d64a6075eb31',
//     __v: 0,
//     data: '{"targets":[{"id":"Target0","name":"video-container","element":"video-container"}],"media":[{"id":"Media0","name":"Media0","url":"#t=,30","target":"video","duration":30,"controls":false,"tracks":[{"name":"","id":"0","order":0,"trackEvents":[{"id":"0.2517166426214.6475","type":"sequencer","track":"0","name":"0.2517166426214.6475","popcornOptions":{"_id":"5e95cb81f924f61ff0122ade","updatedAt":"2020-04-14T14:41:05.728Z","createdAt":"2020-04-14T14:41:05.728Z","kind":"video","preview":null,"url":"http://media.vidcloud.io/video/6f91544a-7cd7-498b-beaf-bd17334f8e65.mp4","owner":{"_id":"5a9007349ab52100041dac25","email":"superadmin@digistrats.com","fullName":"Administrator"},"roles":[],"title":"6f91544a-7cd7-498b-beaf-bd17334f8e65.mp4","src":"http://media.vidcloud.io/video/6f91544a-7cd7-498b-beaf-bd17334f8e65.mp4","type":"sequencer","start":0.25,"end":2.712,"id":"0.2517166426214.6475","zindex":1000,"source":["http://media.vidcloud.io/video/6f91544a-7cd7-498b-beaf-bd17334f8e65.mp4"],"duration":2.462,"from":0,"contentType":"video/mp4","in":0,"out":2.462,"target":"video-container"}}]}]}],"template":"basic","tags":[]}',
//     description: '',
//     name: 'transitions-test',
//     thumbnail: '',
//     user: '5a9007349ab52100041dac25',
//     allowedSocials: [],
//     editor: 'revolution',
//   },
//   editor: 'revolution',
//   editingMode: 'dynamic',
//   _id: '5ea5841e88a5d64a6075eb31',
// };
