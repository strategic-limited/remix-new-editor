// PLUGIN: Seethroughtext

import {
  ADVANCED_GROUP, BACKGROUND, BACKGROUND_COLOR,
  BOLD, DEFAULT_FONT,
  END,
  FIELD_TEXT,
  FONT_DECORATIONS, FONT_FAMILY,
  HTML_FIELD_TEXT,
  ITALICS,
  RESPONSIVE,
  START
} from "../../../constants/popcorn";
import {CHECKBOX, COLOR, CONTENTEDITABLE_TEXTAREA, MULTILINE, SELECT, TIME} from "../../../constants/forms";
import {CARET_FIELDS} from "../../../constants/tokens";
import fonts from "../../../constants/fonts";

const selectFonts = [];
fonts.map(item => (selectFonts.push({ label: item, value: item })));

(function(Popcorn) {
  const DEFAULT_BACKGROUND = "#000000";
  const DEFAULT_FONT_SIZE = 10;
  const DEFAULT_FONT_COLOR = "#000000";
  const DEFAULT_SHADOW_COLOR = "#444444";
  const DEFAULT_FONT = "Bowlby One SC";

  function buildScripts(options) {
    if (!options.scripts) {
      options.scripts = {};

      Object.keys(options._natives.manifest.options.scripts).forEach((key) => {
        options.scripts[key] = '';
      });
    } else {
      options.scripts._compiled = options.scripts._compiled || {};

      Object.keys(options._natives.manifest.options.scripts).forEach( (key) => {
        /*jslint evil: true */
        const fn = new Function('options', options.scripts[key]);
        options.scripts._compiled[key] = function () {
          return fn.apply(fn, [{
            event: options
          }]);
        };
      });
    }
  }

  function textfillSvg(options) {
    let fontSize = 20;
    const outer = options._container;
    const text = outer.getElementsByTagName('text')[0];

    if (text) {
      let textDimensions = text.getComputedTextLength();
      do {
        fontSize -= 1;
        outer.style.font = options.fontDecorations + " " + fontSize + "em " + options.fontFamily;
        textDimensions = text.getComputedTextLength();
      } while ((textDimensions > outer.clientWidth) && (options.text.length > 0) && (fontSize > 0));
    }
  }

  function createText(parent, options) {
    const outer = document.createElement('div');
    // outer.classList.add('inner-canvas-inner');
    outer.style.fontFamily = 'inherit';
    const fontSize = 20;
    Object.assign(outer.style, {
      width: '100%',
      height: '100%',
      font: options.fontDecorations.bold + " " + fontSize + "em " + options.fontFamily,
    });

    let trans = options.opacity;
    if (trans <= 0) {
      trans = 0;
    } else if (trans >= 100) {
      trans = 100;
    }

    let bgcolor = DEFAULT_BACKGROUND;
    // if (options.background) {
    if (options.backgroundColor) {
      bgcolor = options.backgroundColor;
    }
    const hex = bgcolor.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    bgcolor = "rgba(" + r + "," + g + "," + b + "," + trans / 100 + ")";
    let text = options.text;

    if (window.Butter && window.Butter.Editor) {
      text = window.TokensHelper.wrapSvgTokens(options.text);
    }

    outer.innerHTML =
      '<svg class="knockout__svg" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">' +
      '<mask id="text-clip-' + options.id + '">' +
      '<rect id="bg" width="100%" height="100%" fill="white"/>' +
      '<text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" fill="#000">' + text + '</text>' +
      '</mask>' +
      '<rect width="100%" height="100%" style="fill: ' + bgcolor + ';" mask="url(#text-clip-' + options.id + ')"/>' +
      '</svg>';

    parent.appendChild(outer);

    // align size of element after building DOM to get real dimensions
    setTimeout(() => {
      textfillSvg(options);
    }, 100);
  }

  Popcorn.plugin("seethroughtext", {
    manifest: {
      about: {
        name: "Popcorn Maker See-through text Plugin",
        varsion: "0.1",
        author: "Arnel Celedonio @digistrats",
        website: "http://digistrats.com"
      },
      options: {
        // text: {
        //   editingModes: ['dynamic', 'static'],
        //   elem: "editable-div",
        //   label: "Text",
        //   multiline: true,
        //   "default": "VIDEO"
        // },
        [HTML_FIELD_TEXT]: {
          name: HTML_FIELD_TEXT,
          type: CONTENTEDITABLE_TEXTAREA,
          variant: MULTILINE,
          // default: wrapTokens(text.default),
          additionalFieldName: FIELD_TEXT,
          caretName: CARET_FIELDS[HTML_FIELD_TEXT],
        },
        linkUrl: {
          editingModes: ['dynamic', 'static'],
          elem: "editable-div",
          type: "text",
          label: "Link URL",
          caretField: 'urlCaretOffset',
          hidden: true
        },
        linkTarget: {
          editingModes: ['dynamic', 'static'],
          elem: "select",
          options: ["New Tab", "Current Tab"],
          values: ["_blank", "_parent"],
          label: "Open Link In",
          "default": "_blank",
          hidden: true
        },
        position: {
          editingModes: ['dynamic', 'static'],
          elem: "select",
          options: ["Custom", "Middle", "Bottom", "Top"],
          values: ["custom", "middle", "bottom", "top"],
          label: "Text Position",
          "default": "custom",
          hidden: true
        },
        alignment: {
          editingModes: ['dynamic', 'static'],
          elem: "select",
          options: ["Center", "Left", "Right"],
          values: ["center", "left", "right"],
          label: "Text Alignment",
          "default": "left",
          hidden: true
        },
        [START]: {
          name: START,
          type: TIME,
          label: 'Start',
          group: 'basic',
          default: 0,
        },
        [END]: {
          name: END,
          type: TIME,
          label: 'End',
          group: 'basic',
          default: 5,
        },
        // fontFamily: {
        //   editingModes: ['dynamic', 'static'],
        //   elem: "select",
        //   label: "Font",
        //   styleClass: "",
        //   googleFonts: true,
        //   group: "advanced",
        //   "default": DEFAULT_FONT
        // },
        [FONT_FAMILY]: {
          name: FONT_FAMILY,
          items: selectFonts,
          type: SELECT,
          label: 'Font',
          googleFonts: true,
          group: ADVANCED_GROUP,
          default: DEFAULT_FONT,
        },
        fontColor: {
          editingModes: ['dynamic', 'static'],
          elem: "input",
          type: "color",
          label: "Font color",
          "default": DEFAULT_FONT_COLOR,
          group: "advanced",
          hidden: true
        },
        shadow: {
          editingModes: ['dynamic', 'static'],
          elem: "input",
          type: "checkbox",
          label: "Shadow",
          "default": false,
          group: "advanced",
          hidden: true
        },
        shadowColor: {
          editingModes: ['dynamic', 'static'],
          elem: "input",
          type: "color",
          label: "Shadow colour",
          "default": DEFAULT_SHADOW_COLOR,
          group: "advanced",
          hidden: true
        },
        // background: {
        //   editingModes: ['dynamic', 'static'],
        //   elem: "input",
        //   type: "checkbox",
        //   label: "Background",
        //   "default": false,
        //   group: "advanced"
        // },
        [BACKGROUND]: {
          name: BACKGROUND,
          type: CHECKBOX,
          label: 'Background',
          default: false,
          group: ADVANCED_GROUP,
        },
        // backgroundColor: {
        //   editingModes: ['dynamic', 'static'],
        //   elem: "input",
        //   type: "color",
        //   label: "Background color",
        //   "default": DEFAULT_BACKGROUND,
        //   group: "advanced"
        // },
        [BACKGROUND_COLOR]: {
          name: BACKGROUND_COLOR,
          type: COLOR,
          label: 'Background color',
          default: DEFAULT_BACKGROUND,
          group: ADVANCED_GROUP,
        },
        opacity: {
          default: 100,
          hidden: true,
        },
        // fontDecorations: {
        //   editingModes: ['dynamic', 'static'],
        //   elem: "checkbox-group",
        //   labels: {bold: "Bold"},
        //   "default": {bold: false},
        //   group: "advanced"
        // },
        [FONT_DECORATIONS]: {
          name: FONT_DECORATIONS,
          [BOLD]: {
            name: BOLD,
            label: 'Bold',
            type: CHECKBOX,
          },
          default: { [BOLD]: false },
          group: ADVANCED_GROUP,
        },
        left: {
          editingModes: ['dynamic', 'static'],
          elem: "input",
          type: "number",
          label: "Left",
          units: "%",
          "default": 25,
          hidden: true
        },
        top: {
          editingModes: ['dynamic', 'static'],
          elem: "input",
          type: "number",
          label: "Top",
          units: "%",
          "default": 0,
          hidden: true
        },
        width: {
          editingModes: ['dynamic', 'static'],
          elem: "input",
          type: "number",
          units: "%",
          label: "Width",
          "default": 50,
          hidden: true
        },
        zindex: {
          editingModes: ['dynamic', 'static'],
          hidden: true
        },
        scripts: {
          onStart: "",
          onEnd: ""
        }
      }//options
    }, //manifest
    _setup: function (options) {
      let target = Popcorn.dom.find(options.target);
      const  container = document.createElement("div");
      const  context = this;
      let  fontSheet;
      const  fontDecorations = options.fontDecorations || options._natives.manifest.options.fontDecorations["default"];
      const innerDivCanvas = document.createElement("div");
      innerDivCanvas.classList.add('inner-canvas');
      innerDivCanvas.style.fontFamily = 'inherit';

      container.style.position = innerDivCanvas.style.position = "absolute";
      container.style.width = innerDivCanvas.style.width = "100%";
      container.style.top = innerDivCanvas.style.top = "0";
      container.style.left = innerDivCanvas.style.left = "0";
      container.style.height = innerDivCanvas.style.height = "100%";
      // container.style.zIndex = innerDivCanvas.style.zIndex = "1000";
      container.style.zIndex = innerDivCanvas.style.zIndex = options.zindex;
      target.appendChild(container);
      container.appendChild(innerDivCanvas);
      options._container = container;
      container.classList.add('popcorn-see-through-text');
      container.classList.add('popcorn-none');
      container.classList.add("off");

      /* Detect if we're not in editor */
      if (!(window.Butter && window.Butter.Editor)) {
        container.style.pointerEvents = (!options.linkUrl || options.linkUrl === '') ? 'none' : 'auto';
      }

      if (!target) {
        target = context.media.parentNode;
      }

      options.fontFamily = options.fontFamily ? options.fontFamily : options._natives.manifest.options.fontFamily.default;

      options._target = target;
      fontSheet = document.createElement("link");
      fontSheet.rel = "stylesheet";
      fontSheet.type = "text/css";
      fontSheet.href = "https://fonts.googleapis.com/css?family=" + options.fontFamily.replace(/\s/g, "+");
      document.head.appendChild(fontSheet);
      // options.fontFamily = options.fontFamily ? options.fontFamily : options._natives.manifest.options.fontFamily["default"];
      // Store reference to generated sheet for removal later, remove any existing ones
      options._fontSheet = fontSheet;

      options.toString = function () {
        return options.text || options._natives.manifest.options.text["default"];
      };
      //options.fontDecorations = fontDecorations.bold ? "bold" : "normal";
      options.fontDecorations = fontDecorations.bold === true ? "bold" : "normal";
      options.fontSize = options.fontSize ? options.fontSize : DEFAULT_FONT_SIZE;

      fontSheet.onload = () => {
        // Apply all the styles
        container.style.fontFamily = options.fontFamily ? `"${options.fontFamily}"` : DEFAULT_FONT;
        createText(innerDivCanvas, options);
      };

      setTimeout(() => {
        textfillSvg(options);
      }, 100);
      buildScripts(options);
    },
    start(event, options) {
      const container = options._container;

      if (container) {
        container.classList.add("on");
        container.classList.remove("off");
      }

      setTimeout(() => {
        textfillSvg(options);
      }, 0);
      buildScripts(options);
      if (options.scripts && options.scripts._compiled && options.scripts._compiled.onStart) {
        options.scripts._compiled.onStart();
      }
    },
    end(event, options) {
      if (options._container) {
        options._container.classList.add("off");
        options._container.classList.remove("on");
      }

      buildScripts(options);
      if (options.scripts && options.scripts._compiled && options.scripts._compiled.onEnd) {
        options.scripts._compiled.onEnd();
      }
    },
    _update(trackEvent, options) {console.log('UPDATE options => ', options);

      if (options.backgroundColor !== undefined && options.backgroundColor !== trackEvent.backgroundColor) {
        // const a = trackEvent._container.querySelectorAll("rect");
        // a[1].style.fill = options.backgroundColor;
        trackEvent.backgroundColor = options.backgroundColor;

        const a = trackEvent._container.querySelector(".inner-canvas");
        const b = a.querySelector('div');
        a.removeChild(b);
        createText(a, trackEvent);
      }

      if (options.fontDecorations && options.fontDecorations.bold !== undefined &&
        options.fontDecorations.bold !== trackEvent.fontDecorations.bold) {
        trackEvent._container.style.fontWeight = options.fontDecorations.bold ? 'bold' : 'normal';
        trackEvent.fontDecorations = options.fontDecorations;

        const a = trackEvent._container.querySelector(".inner-canvas");
        const b = a.querySelector('div');
        a.removeChild(b);
        createText(a, trackEvent);
      }

      if (options.fontFamily !== undefined && options.fontFamily !== trackEvent.fontFamily) {
        trackEvent.fontFamily = options.fontFamily;
        //for reset
        // const a = trackEvent._container.querySelector(".inner-canvas-inner");
        // a.style.fontFamily = trackEvent.fontFamily;

        const fontSheet = document.createElement('link');
        fontSheet.rel = 'stylesheet';
        fontSheet.type = 'text/css';
        trackEvent.fontFamily = trackEvent.fontFamily
          ? trackEvent.fontFamily
          : trackEvent._natives.manifest.options.fontFamily.default;
        // Store reference to generated sheet for removal later, remove any existing ones
        trackEvent._fontSheet = fontSheet;

        fontSheet.onload = () => {
          trackEvent._container.style.fontFamily = `"${options.fontFamily}"`;
          trackEvent._container.firstChild.style.fontFamily = `"${options.fontFamily}"`;
          // const a = trackEvent._container.querySelector(".inner-canvas-inner");
          // a.style.fontFamily = `"${options.fontFamily}"`;

          const a = trackEvent._container.querySelector(".inner-canvas");
          const b = a.querySelector('div');
          a.removeChild(b);
          createText(a, trackEvent);
        };
        document.head.appendChild(fontSheet);
        fontSheet.href = `https://fonts.googleapis.com/css?family=${options.fontFamily.replace(/\s/g, '+')}:400,700`;
      }

      if (options.text && options.text !== trackEvent.text) {
        trackEvent.text = options.text
      }
      if (options.htmlText && options.htmlText !== trackEvent.htmlText) {
        trackEvent.htmlText = options.htmlText;
        const innerText = trackEvent._container.querySelector("text");
        innerText.innerHTML = trackEvent.htmlText;

        const a = trackEvent._container.querySelector(".inner-canvas");
        const b = a.querySelector('div');
        a.removeChild(b);
        createText(a, trackEvent);
      }
      if (options.opacity !== undefined && options.opacity !== trackEvent.opacity) {
        trackEvent.opacity = options.opacity;
        trackEvent._container.style.opacity = `${trackEvent.opacity}%`;
      }

      console.log('_update options => ', options)
      console.log('_update trackEvent => ', trackEvent)
    },
    _teardown(options) {
      if (options._container && options._target) {
        options._target.removeChild(options._container);
      }

      if (options._fontSheet) {
        document.head.removeChild(options._fontSheet);
      }
    }
  });
}(window.Popcorn));
