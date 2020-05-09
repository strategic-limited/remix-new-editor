import fonts from '../../../constants/fonts';
import {ARRAY_ELEMENTS_RETARGET, ARRAY_TRANSITIONS} from '../../../constants/settings/retarget-settings';

const { extendObservable } = require('mobx');
import { ALIGNMENT, DEFAULT_FONT } from '../../../constants/popcorn';
import { RADIO } from '../../../constants/forms';

// const selectFonts = [];
// fonts.map(item => (selectFonts.push({ label: item, value: item })));
function array2Select(array) {
  const completedArray = [];
  array.sort().map(item => (completedArray.push({ label: item, value: item })));
  return completedArray;
}


(function (Popcorn) {
  const
    BASIC_TOKEN = 'WEZLdFZhcnRiSllNNzJTNTo0ajRZdEV1QmEyYmFxckRN';
  const DEFAULT_INPUT_FONT_COLOR = '#000000';
  const DEFAULT_FORM_FONT_COLOR = '#ffffff';
  const DEFAULT_BACKGROUND_COLOR = '#000000';
  const DEFAULT_INNER_FONT_COLOR = '#ffffff';
  const DEFAULT_BUTTON_BACKGROUND_COLOR = '#eb5054';
  const DEFAULT_BUTTON_FONT_COLOR = '#ffffff';
  const DEFAULT_BUTTON_BOTTOM_BORDER_COLOR = '#c85135';
  const DEFAULT_BUTTON_BORDER_RADIUS = '1';
  const EMAIL_REGEX = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const WEBHOOK_REGEX = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/;
  const PHONE_REGEX = /^(\+[0-9\s]*-?)?(\([0-9\s]*\))?[0-9-.\s]{10,14}$/;

  Popcorn.compose('retargetForm', () => {
    let _popcorn;

    function isMobile() {
      return navigator.userAgent.match(/(iPad|iPhone|iPod|Android)/g);
    }

    function create(type) {
      return document.createElement(type);
    }

    function rgb2hex(rgb) {
      rgb = rgb.match(/^rgba?[\s+]?\([\s+]?(\d+)[\s+]?,[\s+]?(\d+)[\s+]?,[\s+]?(\d+)[\s+]?/i);
      return (rgb && rgb.length === 4) ? `#${
        (`0${parseInt(rgb[1], 10).toString(16)}`).slice(-2)
      }${(`0${parseInt(rgb[2], 10).toString(16)}`).slice(-2)
      }${(`0${parseInt(rgb[3], 10).toString(16)}`).slice(-2)}` : '';
    }

    function getRgba(color, alpha) {
      if (!color) {
        return;
      }
      return `rgba(${
        parseInt(color.substring(1, 3), 16)},${
        parseInt(color.substring(3, 5), 16)},${
        parseInt(color.substring(5, 7), 16)
      }, ${alpha ? alpha / 100.0 : 0})`;
    }

    function validateValues(regexp, value) {
      let isValid = true;
      value.split(',').map((item) => item.trim()).forEach((item) => {
        if (!regexp.test(item)) {
          isValid = false;
        }
      });
      return isValid;
    }

    function buildFormSubmission(form) {
      const result = {};
      for (let i = 0; i < form.elements.length; i++) {
        const element = form.elements[i];
        if (element.type === 'hidden' || !element.value || !element.getAttribute('name')) {
          continue;
        }
        result[element.getAttribute('name')] = element.value;
      }
      return result;
    }

    function validateFormSubmission(options, submission) {
      const nonemptyValidator = function (val) {
        if (val && val.length > 0) {
          return null;
        }
        return 'value can\'t be empty';
      };
      const validators = {
        singleline: nonemptyValidator,
        multiline: nonemptyValidator,
        email(val) {
          if (nonemptyValidator(val)) {
            return nonemptyValidator(val);
          }
          if (!EMAIL_REGEX.test(val)) {
            return 'email format is invalid';
          }
        },
        number(val) {
          if (nonemptyValidator(val) || !/^[0-9]*$/.test(val)) {
            return 'value is not a valid number';
          }
        },
        date: nonemptyValidator,
      };

      let validationMessage = null;
      options.elements.forEach((element) => {
        const result = validators[element.type](submission[element.token]);
        if (result) {
          validationMessage = `Validation failed for ${element.label}: ${result}`;
        }
      });
      return validationMessage;
    }

    function resumePlayback(options) {
      _popcorn.interactive = true;
      if (options._transitionContainer) {
        options._transitionContainer.classList.remove('on');
        options._transitionContainer.classList.add('off');
      }

      if (options._container) {
        options._container.style.zIndex = '-9999';
      }
    }

    function buildForm(element) {
      const form = document.createElement('form');
      const personalizedTokens = window.digistrats ? window.digistrats.getPersonalizedTokens(true) : {};

      const inner = document.createElement('div');
      inner.classList.add('form-inner');

      const innerHeight = element.options.innerHeight || element.manifest.options.innerHeight.default;
      const innerWidth = element.options.innerWidth || element.manifest.options.innerWidth.default;
      if (!isMobile()) {
        inner.style.display = 'flex';
        inner.style.justifyContent = 'center';
        inner.style.height = `${innerHeight}%`;
        inner.style.width = `${innerWidth}%`;
        inner.style.alignItems = 'center';
        inner.style.margin = 'auto';
      } else {
        inner.style.margin = 'auto';
        inner.style.height = '90%';
        inner.style.width = inner.style.minWidth = '90%';
      }
      if (element.options.innerColor) {
        inner.style.background = getRgba(element.options.innerColor,
          element.options.innerOpacity);
      }

      const formScrollable = document.createElement('div');
      formScrollable.classList.add('form-scrollable');
      formScrollable.style.width = '70%';

      const formScrollableInner = document.createElement('div');
      formScrollableInner.classList.add('form-scrollable-inner');

      if (element.options.brandLogoSrc) {
        const brandLogoHandle = document.createElement('img');
        brandLogoHandle.classList.add('brand-logo');
        brandLogoHandle.setAttribute('src', element.options.brandLogoSrc);
        formScrollableInner.appendChild(brandLogoHandle);
      }

      const fontSheet = document.createElement('link');
      fontSheet.rel = 'stylesheet';
      fontSheet.type = 'text/css';
      element._fontSheet = fontSheet;
      fontSheet.onload = function () {
        element._container.style.fontFamily = element.options.fontFamily;
        element._container.querySelectorAll('button').forEach((item) => {
          item.style.fontFamily = element.fontFamily;
        });
      };

      fontSheet.href = `https://fonts.googleapis.com/css?family=${
        element.options.fontFamily.replace(/\s/g, '+')}:400,700`;
      document.head.appendChild(fontSheet);

      const captionHandle = document.createElement('div');
      captionHandle.classList.add('retarget-caption');
      captionHandle.innerText = element.options.caption
          || element.manifest.options.caption.default;
      captionHandle.style.fontSize = `${element.options.captionFontSize
          || element.options.fontSize}%`;
      captionHandle.style.textAlign = element.options.captionAlignment;
      formScrollableInner.appendChild(captionHandle);
      captionHandle.style.marginBottom = '0.5em';

      const inputWrapper = document.createElement('div');
      inputWrapper.classList.add('input-wrapper');

      element.options.elements.forEach((declaration) => {
        let input;
        switch (declaration.type) {
          case 'singleline':
            input = document.createElement('input');
            input.setAttribute('type', 'text');
            input.setAttribute('maxlength', '80');
            break;
          case 'multiline':
            input = document.createElement('textarea');
            input.setAttribute('maxlength', '250');
            break;
          case 'email':
            input = document.createElement('input');
            input.setAttribute('type', 'email');
            break;
          case 'number':
            input = document.createElement('input');
            input.setAttribute('type', 'text');
            input.setAttribute('maxlength', '80');
            input.setAttribute('pattern', '\\d*');
            input.addEventListener('input', () => {
              const strippedNumber = input.value.replace(/[^0-9]/g, '');
              input.value = strippedNumber;
            });
            break;
          case 'date':
            input = document.createElement('input');
            input.style['-webkit-appearance'] = 'none';
            input.style['-moz-appearance'] = 'none';
            input.setAttribute('type', 'date');
            input.valueAsDate = new Date();
            break;
        }
        input.setAttribute('name', declaration.token);
        // input.style.width = '78%';
        if (personalizedTokens[declaration.token]) {
          input.setAttribute('value', personalizedTokens[declaration.token]);
        }
        input.setAttribute('placeholder', `${declaration.label} `);
        inputWrapper.appendChild(input);
      });

      inputWrapper.style.display = 'flex';
      inputWrapper.style.justifyContent = 'space-between';
      inputWrapper.style.flexGrow = '4';
      inputWrapper.style.marginRight = '0.5em';
      inputWrapper.style.color = DEFAULT_INPUT_FONT_COLOR;

      var buttonsInner = document.createElement('div');
      buttonsInner.classList.add('buttons-inner');
      buttonsInner.style.width = 'auto';
      buttonsInner.style.flexGrow = '1';
      buttonsInner.style.display = 'grid';

      var submitButton = document.createElement('button');
      submitButton.innerText = element.options.btnText || 'Play';

      var wrapperContainer = document.createElement('div');
      wrapperContainer.classList.add('input-wrapper-container');
      wrapperContainer.appendChild(inputWrapper);
      buttonsInner.appendChild(submitButton);
      wrapperContainer.appendChild(buttonsInner);

      if (element.options.elements.length === 2) {
        wrapperContainer.style.flexDirection = 'column';
        inputWrapper.style.flexDirection = 'column';
        inputWrapper.style.width = '70%';
        inputWrapper.style.marginRight = '0';
        inputWrapper.querySelector('input').style.marginBottom = '1em';
        buttonsInner.style.width = '70%';
      } else if (element.options.elements.length === 3) {
        inputWrapper.style.flexGrow = '0';
        inputWrapper.style.marginRight = '0';
        inputWrapper.style.flexWrap = 'wrap';
        inputWrapper.style.alignItems = 'center';
        inputWrapper.style.display = 'flex';
        inputWrapper.style.width = '90%';
        wrapperContainer.style.flexDirection = 'column';
        for (var i = 0; i < inputWrapper.childNodes.length - 1; i++) {
          inputWrapper.childNodes[i].style.width = '49%';
        }
        inputWrapper.childNodes[2].style.width = '10%';
        inputWrapper.childNodes[2].style.flexGrow = '5';
        inputWrapper.childNodes[2].style.marginRight = '0.5em';
        inputWrapper.appendChild(buttonsInner);
      } else if (element.options.elements.length === 4) {
        wrapperContainer.style.flexDirection = 'column';
        inputWrapper.style.flexGrow = '0';
        inputWrapper.style.marginRight = '0';
        inputWrapper.style.flexWrap = 'wrap';
        inputWrapper.style.alignItems = 'center';
        inputWrapper.style.display = 'flex';
        inputWrapper.style.width = '100%';
        buttonsInner.style.maxWidth = '100%';
        submitButton.style.padding = '0 1em';
        for (var j = 0; j < inputWrapper.childNodes.length; j++) {
          inputWrapper.childNodes[j].style.width = '49%';
          inputWrapper.childNodes[j].style.marginBottom = '0.5em';
        }
      } else if (element.options.elements.length === 5) {
        inputWrapper.style.flexGrow = '0';
        inputWrapper.style.marginRight = '0';
        inputWrapper.style.flexDirection = 'column';
        for (var k = 0; k < inputWrapper.childNodes.length-1; k++) {
          inputWrapper.childNodes[k].style.marginBottom = '0.5em';
        }
        inputWrapper.style.width = '80%';
        buttonsInner.style.width = '100%';
        buttonsInner.style.maxWidth = '100%';
        submitButton.style.boxSizing = 'border-box';
        wrapperContainer.style.justifyContent = 'center';
        inputWrapper.appendChild(buttonsInner);
      }
      submitButton.style.fontColor = element.options.buttonFontColor;
      formScrollableInner.appendChild(wrapperContainer);

      var skipButton = document.createElement('div');
      skipButton.innerText = 'Skip';
      skipButton.classList.add('skip-button');
      skipButton.style.fontColor = element.options.fontColor;
      skipButton.addEventListener('click', function () {
        if (!document.querySelector("meta[name=project]")) {
          return;
        }
        return resumePlayback(element);
      });

      if (element.options.privacyDisclaimer) {
        const disclaimerHandle = document.createElement('div');
        disclaimerHandle.classList.add('privacy-disclaimer');
        disclaimerHandle.style.fontSize = '40%';
        disclaimerHandle.innerText = element.options.privacyDisclaimer;
        formScrollableInner.appendChild(disclaimerHandle);
      }

      if (element.options.privacyPolicyCaption
          && element.options.privacyPolicyLink) {
        const privacyLinkHandle = document.createElement('a');
        privacyLinkHandle.classList.add('privacy-policy-link');
        privacyLinkHandle.innerText = element.options.privacyPolicyCaption;
        privacyLinkHandle.setAttribute('href', element.options.privacyPolicyLink);
        privacyLinkHandle.setAttribute('target', '_blank');
        formScrollableInner.appendChild(privacyLinkHandle);
      }

      formScrollable.appendChild(formScrollableInner);
      inner.appendChild(formScrollable);
      form.appendChild(inner);
      if (element.options.enableSkipButton) {
        form.appendChild(skipButton);
      }
      form.classList.add('popcorn');
      form.classList.add('retarget-form');
      form.setAttribute('action', '#');

      if (!isMobile()) {
        form.style.top = `${(100 - (element.height
            || element.manifest.options.height.default)) / 2.0}%`;
        form.style.left = `${(100 - (element.width
            || element.manifest.options.width.default)) / 2.0}%`;
        form.style.width = `${element.width
            || element.manifest.options.width.default}%`;
        form.style.height = `${element.height
            || element.manifest.options.height.default}%`;
      } else {
        form.style.width = form.style.height = '90%';
        form.style.top = form.style.left = '5%';
      }
      if (element.options.backgroundImage) {
        form.style.background = `url(${element.options.backgroundImage})`;
      } else if (element.options.backgroundColor) {
        form.style.background = `radial-gradient(circle, ${
          getRgba(element.options.backgroundColor, 7)
        } 10%,${getRgba(element.options.backgroundColor, 80)} 90%,${
          getRgba(element.options.backgroundColor, 100)} 100%)`;
      }
      form.style.backgroundSize = 'cover';
      ['button', 'input', 'textarea'].forEach((type) => {
        form.querySelectorAll(type).forEach((item) => {
          item.style.fontSize = `${+element.options.fontSize + (isMobile() ? 50 : 0)}%`;
        });
      });
      form.style.color = element.options.fontColor;

      form.onsubmit = function () {
        return false;
      };
      ['.buttons-inner > button'].forEach((selector) => {
        form.querySelectorAll(selector).forEach((item) => {
          item.style.width = '100%';
          item.style.boxSizing = 'border-box';
          item.style.borderColor = 'transparent';
          item.style.boxShadow = '0px 1px 1px 0px rgba(0, 0, 0, 0.5)';
          if (element.options.btnBottomBorder) {
            item.style.borderBottom = `1px solid ${
              getRgba(element.options.btnBottomBorder, 100)}`;
          }
          item.style.background = element.options.buttonBackground
            ? getRgba(element.options.buttonBackground, 100)
            : DEFAULT_BUTTON_BACKGROUND_COLOR;
          item.style.borderRadius = `${element.options.buttonBorderRadius}px`;
          item.style.color = element.options.buttonFontColor;
        });
      });

      submitButton.addEventListener('click', () => {
        if (!document.querySelector('meta[name=project]')) {
          return;
        }
        const makeId = JSON.parse(document.querySelector('meta[name=project]').content).id;
        const formData = buildFormSubmission(form);
        const validationMessage = validateFormSubmission(element.options, formData);
        if (validationMessage) {
          return alert(validationMessage);
        }
        const analyticsWriteKey = document.querySelector('meta[property=analyticsWriteKey]').content;
        const optinXhr = new XMLHttpRequest();
        const OPTIN_ENDPOINT = `//dev-api.vidcloud.io/api/makes/${makeId}/opt-in`;
        optinXhr.open('POST', OPTIN_ENDPOINT);
        optinXhr.setRequestHeader('Authorization', `Basic ${analyticsWriteKey}`);
        optinXhr.setRequestHeader('Content-Type', 'application/json');
        optinXhr.send(JSON.stringify({
          data: formData,
          source: 'list builder',
        }));
        if (element.options.webhookEnabled && element.options.webhook && validateValues(WEBHOOK_REGEX, element.webhook)) {
          const webhookXhr = new XMLHttpRequest();
          webhookXhr.open('POST', element.options.webhook);
          webhookXhr.send(JSON.stringify(formData));
        }
        if (element.options.emailEnabled && element.options.emailAddress && validateValues(EMAIL_REGEX, element.emailAddress)) {
          const emailXhr = new XMLHttpRequest();
          if (document.querySelector('meta[name=project]')) {
            const LEAD_ENDPOINT = `//dev-api.vidcloud.io/api/makes/${makeId}/lead`;
            emailXhr.open('POST', LEAD_ENDPOINT);
            emailXhr.setRequestHeader('Authorization', `Basic ${BASIC_TOKEN}`);
            emailXhr.setRequestHeader('Content-Type', 'application/json');
            emailXhr.send(JSON.stringify({
              to: element.options.emailAddress,
              data: formData,
            }));
          }
        }
        const { vidcloud } = window;
        if ((vidcloud && vidcloud.config.clickToPhoneCall)
            && element.options.dialEnabled && element.options.phone && validateValues(PHONE_REGEX, element.phone)) {
          if (element.options.callNotifyAddress) {
            if (window.confirm('By clicking here you agree to give this business access to your basic information in order to notify them that you attempted to make a call.\n'
                + 'They will receive your name, email address and gender.')) {
              const notifyXhr = new XMLHttpRequest();
              const personalizedTokens = window.digistrats ? window.digistrats.getPersonalizedTokens(true) : {};
              if (document.querySelector('meta[name=project]')) {
                const NOTIFY_ENDPOINT = `//dev-api.vidcloud.io/api/makes/${makeId}/notify`;
                notifyXhr.open('POST', NOTIFY_ENDPOINT);
                notifyXhr.setRequestHeader('Authorization', `Basic ${BASIC_TOKEN}`);
                notifyXhr.setRequestHeader('Content-Type', 'application/json');
                notifyXhr.send(JSON.stringify({
                  to: element.options.callNotifyAddress,
                  type: 'phoneCallAttempt',
                  data: {
                    FIRSTNAME: personalizedTokens.FIRSTNAME,
                    LASTNAME: personalizedTokens.LASTNAME,
                    EMAIL: personalizedTokens.EMAIL,
                    GENDER: personalizedTokens.GENDER,
                  },
                }));
              }
              window.open(`tel://${element.options.phone}`);
            }
          } else {
            window.open(`tel://${element.options.phone}`);
          }
        }
        element.options._submitted = true;
        element.options._formData = formData;
        return resumePlayback(element);
      });

      return form;
    }

    function buildScripts(options, manifest) {
      if (!options.scripts) {
        options.scripts = {};

        Object.keys(manifest.options.scripts).forEach((key) => {
          options.scripts[key] = '';
        });
      } else {
        options.scripts._compiled = options.scripts._compiled || {};

        Object.keys(manifest.options.scripts).forEach((key) => {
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

    function onOrientationChange() {
      document.activeElement.blur && document.activeElement.blur();
    }

    return {
      _setup(element) {
        let
          _outer;
        const transition = element.options.transition
              || element.manifest.options.transition.default;

        _popcorn = this;

        function fillOption(optionName) {
          if (!element.options[optionName]) {
            element.options[optionName] = element.manifest.options[optionName].default;
          }
        }

        if (element.options.target) {
          element._target = typeof element.options.target === 'string'
            ? Popcorn.dom.find(element.options.target) : element.options.target;
        }

        if (!element._target) {
          return;
        }

        if (!element.options.elements) {
          element.options.elements = element.manifest.options.elements.default.slice(0);
        }

        ['backgroundColor', 'buttonBorderRadius', 'captionFontSize', 'innerWidth', 'innerHeight',
          'innerOpacity', 'privacyDisclaimer', 'captionAlignment', 'fontColor', 'innerColor',
          'buttonBackground', 'btnBottomBorder', 'fontFamily', 'buttonFontColor'].forEach(fillOption);

        element._container = _outer = create('div');
        _outer.style.position = 'absolute';
        _outer.style.background = 'rgba(62, 62, 81, 0.67)';
        _outer.classList.add('retarget-outer-container');
        // _outer.style.visibility = 'hidden';

        _outer.style.width = _outer.style.height = '100%';
        _outer.style.top = _outer.style.left = '0';
        _outer.style.zIndex = +element.zindex;
        _outer.style.display = 'flex';
        _outer.style.justifyContent = 'center';
        _outer.style.alignItems = 'center';

        element.options.fontSize = element.options.fontSize
            || element.manifest.options.fontSize.default;

        element._transitionContainer = buildForm(element);
        _outer.appendChild(element._transitionContainer);

        if (!isMobile()) {
          element._target.appendChild(element._container);
        } else {
          window.document.body.appendChild(element._container);
        }

        element._transitionContainer.classList.add(transition);
        element._transitionContainer.classList.add('off');

        element.options.toString = function () {
          return 'List Builder';
        };

        buildScripts(element.options, element.manifest);

        extendObservable(element, {
          _container: element._container,
        });
        // return {_container: element._container};
      },

      start(element) {
        if (element.options._submitted) {
          return;
        }
        const
          container = element._container;
        const transitionContainer = element._transitionContainer;

        container.style.zIndex = '9999';
        container.style.display = 'flex';
        if (container) {
          container.style.visibility = 'visible';

          // Safari Redraw hack - #3066
          container.style.display = 'none';
          container.style.display = '';
        }

        if (transitionContainer) {
          // Safari Redraw hack - #3066
          const safariHack = function () {
            transitionContainer.style.display = 'none';
            transitionContainer.style.display = '';
          };

          transitionContainer.classList.add('on');
          transitionContainer.classList.remove('off');

          if (['popcorn-fade', 'popcorn-slide-up', 'popcorn-slide-down']
            .indexOf(element.options.transition) === -1) {
            safariHack();
          } else {
            setTimeout(safariHack, 430);
          }
        }

        buildScripts(element.options, element.manifest);
        if (element.options.scripts && element.options.scripts._compiled
            && element.options.scripts._compiled.onStart) {
          element.options.scripts._compiled.onStart();
        }

        _popcorn.interactive = false;
        window.addEventListener('orientationchange', onOrientationChange);
      },

      end(element) {
        window.removeEventListener('orientationchange', onOrientationChange);
        _popcorn.interactive = true;

        if (element._transitionContainer) {
          element._transitionContainer.classList.remove('on');
          element._transitionContainer.classList.add('off');
        }

        if (element._container) {
          element._container.style.zIndex = '-9999';
        }

        buildScripts(element.options, element.manifest);
        if (element.options.scripts && element.options.scripts._compiled
            && element.options.scripts._compiled.onEnd) {
          element.options.scripts._compiled.onEnd();
        }
      },

      _update(element, options) {
        let formUpdateNeeded = false;

        function updateElement(fieldName) {
          if (options.hasOwnProperty(fieldName)) {
            element.options[fieldName] = options[fieldName];
            formUpdateNeeded = true;
          }
        }

        if (options.transition && options.transition !== element.options.transition) {
          element._container.classList.remove(element.options.transition);
          element.options.transition = options.transition;
          element._container.classList.add(element.transition);
        }

        if (options.zindex) {
          element._container.style.zIndex = element.zindex = +options.zindex;
        }
        if (element._container) {
          const form = element._container.querySelector('form');
          const inner = form.querySelector('.form-inner');

          updateElement('elements', form);
          updateElement('brandLogoSrc', form);
          updateElement('caption', form);
          updateElement('btnText', form);
          updateElement('privacyDisclaimer', form);
          updateElement('privacyPolicyCaption', form);
          updateElement('privacyPolicyLink', form);
          updateElement('enableSkipButton', form);

          if (formUpdateNeeded) {
            element._container.removeChild(form);
            element._transitionContainer = buildForm(element);
            element._container.appendChild(element._transitionContainer);
          }

          if (options.hasOwnProperty('backgroundImage')) {
            element.options.backgroundImage = options.backgroundImage;
            form.style.background = `url(${options.backgroundImage}) no-repeat`;
          }
          if (options.hasOwnProperty('backgroundColor')) {
            element.options.backgroundColor = options.backgroundColor;
            form.style.background = `radial-gradient(circle, ${
              options.backgroundColor} 10%,${
              options.backgroundColor} 90%,${
              options.backgroundColor} 100%)`;
          }
          if (options.hasOwnProperty('captionFontSize')) {
            element.options.captionFontSize = options.captionFontSize;
            form.querySelector('.retarget-caption').style.fontSize = `${options.captionFontSize}%`;
          }
          if (options.hasOwnProperty('captionAlignment')) {
            element.options.captionAlignment = options.captionAlignment;
            form.querySelector('.retarget-caption').style.textAlign = options.captionAlignment;
          }
          if (options.hasOwnProperty('innerWidth')) {
            element.options.innerWidth = options.innerWidth;
            inner.style.width = `${options.innerWidth}%`;
          }
          if (options.hasOwnProperty('innerHeight')) {
            element.options.innerHeight = options.innerHeight;
            inner.style.height = `${element.options.innerHeight}%`;
          }


          if (options.hasOwnProperty('innerColor')) {
            element.options.innerColor = options.innerColor;
            if (element.options.innerColor) {
              element.innerColor = rgb2hex(element.options.innerColor);
              inner.style.background = getRgba(element.innerColor,
                element.options.innerOpacity);
            }
          }
          if (options.hasOwnProperty('innerOpacity')) {
            element.options.innerOpacity = options.innerOpacity;
            if (element.options.innerColor) {
              element.innerColor = rgb2hex(element.options.innerColor);
              inner.style.background = getRgba(element.innerColor,
                element.options.innerOpacity);
            }
          }
          if (options.hasOwnProperty('height')) {
            element.options.height = options.height;
            form.style.top = `${(100 - options.height) / 2.0}%`;
            form.style.height = `${options.height}%`;
          }
          if (options.hasOwnProperty('width')) {
            element.options.width = options.width;
            form.style.left = `${(100 - options.width) / 2.0}%`;
            form.style.width = `${options.width}%`;
          }
          if (options.hasOwnProperty('buttonBackground')) {
            element.options.buttonBackground = options.buttonBackground;
            ['.buttons-inner > button'].forEach((selector) => {
              form.querySelectorAll(selector).forEach((item) => {
                item.style.background = options.buttonBackground;
              });
            });
          }
          if (options.hasOwnProperty('buttonFontColor')) {
            element.options.buttonFontColor = options.buttonFontColor;
            ['.buttons-inner > button'].forEach((selector) => {
              form.querySelectorAll(selector).forEach((item) => {
                item.style.color = options.buttonFontColor;
              });
            });
          }
          if (options.hasOwnProperty('buttonBorderRadius')) {
            element.options.buttonBorderRadius = options.buttonBorderRadius;
            ['.buttons-inner > button'].forEach((selector) => {
              form.querySelectorAll(selector).forEach((item) => {
                item.style.borderRadius = `${options.buttonBorderRadius}%`;
              });
            });
          }
          if (options.hasOwnProperty('btnBottomBorder')) {
            element.options.btnBottomBorder = options.btnBottomBorder;
            ['.buttons-inner > button'].forEach((selector) => {
              form.querySelectorAll(selector).forEach((item) => {
                item.style.borderBottom = `1px solid ${options.btnBottomBorder}`;
              });
            });
          }
          if (options.hasOwnProperty('fontColor')) {
            form.style.color = element.options.fontColor = options.fontColor;
            element._container.querySelectorAll('button').forEach((item) => {
              item.style.fontColor = options.fontColor;
            });
          }
          if (options.hasOwnProperty('fontSize')) {
            element.options.fontSize = options.fontSize;
            ['button', 'input', 'textarea'].forEach((type) => {
              form.querySelectorAll(type).forEach((item) => {
                item.style.fontSize = `${options.fontSize}%`;
              });
            });
          }
          if (options.hasOwnProperty('fontFamily')) {
            const fontSheet = document.createElement('link');
            fontSheet.rel = 'stylesheet';
            fontSheet.type = 'text/css';
            element.options.fontFamily = options.fontFamily
                || element.manifest.options.fontFamily.default;
            // Store reference to generated sheet for removal later, remove any existing ones
            element._fontSheet = fontSheet;
            fontSheet.onload = function () {
              form.style.fontFamily = options.fontFamily;
              form.querySelectorAll('button').forEach((item) => {
                item.style.fontFamily = options.fontFamily;
              });
            };

            fontSheet.href = `https://fonts.googleapis.com/css?family=${
              options.fontFamily.replace(/\s/g, '+')}:400,700`;
            document.head.appendChild(fontSheet);
          }
          if (options.hasOwnProperty('webhook')) {
            element.options.webhook = options.webhook;
          }
          if (options.hasOwnProperty('emailAddress')) {
            element.options.emailAddress = options.emailAddress;
          }
        }
      },
    };
  },
  {
    displayName: 'List Builder',
    options: {
      start: {
        elem: 'input',
        type: 'text',
        label: 'In',
        units: 'seconds',
      },
      end: {
        elem: 'input',
        type: 'text',
        units: 'seconds',
        hidden: true,
      },
      target: {
        hidden: true,
      },
      zindex: {
        hidden: true,
      },
      brandLogoSrc: {
        elem: 'input',
        type: 'url',
        label: 'Brand Logo URL',
      },
      enableSkipButton: {
        name: 'enableSkipButton',
        type: 'checkbox',
        label: 'Enable Skip Button',
        default: true,
      },
      caption: {
        name: 'caption',
        type: 'text',
        label: 'Caption',
        default: 'WANT TO PERSONALIZE YOUR VIDEO EXPERIENCE '
            + 'CONFIRM YOUR INFO BELOW',
      },
      elements: {
        name: 'elements',
        type: 'select',
        // elem: 'sortable-list',
        // group: 'data',
        items: ARRAY_ELEMENTS_RETARGET,
        default: [{
          type: 'email',
          label: 'Email',
          value: 'email',
          token: 'EMAIL',
          id: 0,
        }],
      },
      privacyDisclaimer: {
        name: 'privacyDisclaimer',
        type: 'text',
        label: 'Privacy Disclaimer',
        default: 'By opting in you are giving us permission to reach out to you concerning this service. We will not share your information or spam.',
      },
      privacyPolicyCaption: {
        name: 'privacyPolicyCaption',
        type: 'text',
        label: 'Privacy Policy Label',
        default: '',
      },
      privacyPolicyLink: {
        name: 'privacyPolicyLink',
        type: 'text',
        label: 'Privacy Policy Link',
        default: '',
      },
      width: {
        name: 'width',
        max: 100,
        type: 'number',
        label: 'Width',
        default: 100,
      },
      height: {
        type: 'number',
        name: 'height',
        label: 'Height',
        default: 100,
      },
      fontFamily: {
        name: 'fontFamily',
        items: array2Select(fonts),
        type: 'select',
        label: 'Font',
        googleFonts: true,
        // defaultFontSelect: array2Select(fonts).filter(item => item.label === 'Bevan'),
        default: 'Bevan',
      },
      captionFontSize: {
        type: 'slider',
        name: 'captionFontSize',
        label: 'Caption Font Size',
        default: 76,
      },
      captionAlignment: {
        type: 'radio',
        name: 'captionAlignment',
        values: ['center', 'left', 'right'],
        default: 'center',
        label: 'Caption Alignment',
      },
      fontSize: {
        type: 'slider',
        name: 'fontSize',
        label: 'Font Size',
        default: 60,
      },
      fontColor: {
        type: 'color',
        name: 'fontColor',
        label: 'Font color',
        default: DEFAULT_FORM_FONT_COLOR,
      },
      innerWidth: {
        type: 'number',
        name: 'innerWidth',
        label: 'Inner Width',
        default: 90,
      },
      innerHeight: {
        type: 'number',
        name: 'innerHeight',
        label: 'Inner Height',
        default: 100,
      },
      innerColor: {
        type: 'color',
        name: 'innerColor',
        label: 'Inner Color',
        default: DEFAULT_INNER_FONT_COLOR,
      },
      innerOpacity: {
        type: 'slider',
        name: 'innerOpacity',
        label: 'Inner Opacity',
        default: 0,
      },
      backgroundImage: {
        elem: 'input',
        type: 'url',
        label: 'Background Source URL',
      },
      backgroundColor: {
        type: 'color',
        name: 'backgroundColor',
        label: 'Background color',
        default: DEFAULT_BACKGROUND_COLOR,
      },
      btnText: {
        name: 'btnText',
        type: 'text',
        label: 'Submit Button Label',
        default: 'Play',
      },
      buttonBackground: {
        type: 'color',
        name: 'buttonBackground',
        label: 'Button Background color',
        default: DEFAULT_BUTTON_BACKGROUND_COLOR,
      },
      buttonFontColor: {
        type: 'color',
        name: 'buttonFontColor',
        label: 'Button Font color',
        default: DEFAULT_BUTTON_FONT_COLOR,
      },
      buttonBorderRadius: {
        type: 'number',
        name: 'buttonBorderRadius',
        label: 'Button border radius',
        default: DEFAULT_BUTTON_BORDER_RADIUS,
      },
      btnBottomBorder: {
        type: 'color',
        name: 'btnBottomBorder',
        label: 'Button Bottom Border color',
        default: DEFAULT_BUTTON_BOTTOM_BORDER_COLOR,
      },
      webhookEnabled: {
        name: 'webhookEnabled',
        type: 'checkbox',
        label: 'Webhook Call',
        default: true,
      },
      webhook: {
        name: 'webhook',
        type: 'text',
        label: 'Webhook Address',
        default: '',
      },
      dialEnabled: {
        name: 'dialEnabled',
        type: 'checkbox',
        label: 'Call Phone Number',
        default: false,
      },
      phone: {
        name: 'phone',
        type: 'number',
        label: 'Phone Number',
        caretField: 'urlCaretOffset',
        labelHint: true,
        integrations: true,
        default: '',
      },
      callNotifyAddress: {
        name: 'callNotifyAddress',
        type: 'email',
        label: 'Email to notify about call attempt',
        default: '',
      },
      verifyWebhook: {
        elem: 'button',
        type: 'button',
        label: 'Test Webhook',
      },
      emailEnabled: {
        name: 'emailEnabled',
        type: 'checkbox',
        label: 'Email Notification',
        default: false,
      },
      emailAddress: {
        name: 'emailAddress',
        type: 'email',
        label: 'Notification Address',
        caretField: 'urlCaretOffset',
      },
      transition: {
        type: 'select',
        name: 'transition',
        items: ARRAY_TRANSITIONS,
        // options: [ "None",
        //   "Pop",
        //   "Fade",
        //   "Fade In",
        //   "Fade In Up",
        //   "Slide Up",
        //   "Slide Down",
        //   "Swivel In (Y-axis)",
        //   "Swivel In (X-axis)",
        //   "Typing Effect",
        //   "Blur (White)",
        //   "Wobble Vertical",
        //   "Wobble Horizontal",
        //   "Wobble Diagonal",
        //   "Pulse (Looped)",
        //   "Push",
        //   "Bob",
        //   "Buzz",
        //   "Buzz out",
        //   "Stroke Pulse (Looped)",
        //   "Flicker"
        // ],
        //
        // values: [ "popcorn-none",
        //   "popcorn-pop",
        //   "popcorn-fade",
        //   "popcorn-fade-in",
        //   "popcorn-fade-in-up",
        //   "popcorn-slide-up",
        //   "popcorn-slide-down",
        //   "popcorn-swivel-y",
        //   "popcorn-swivel-x",
        //   "popcorn-typing-form",
        //   "popcorn-blur-w",
        //   "popcorn-wobble-vertical",
        //   "popcorn-wobble-horizontal",
        //   "popcorn-wobble-diagonal",
        //   "popcorn-pulse",
        //   "popcorn-push",
        //   "popcorn-bob",
        //   "popcorn-buzz",
        //   "popcorn-buzz-out",
        //   "popcorn-stroke-pulse",
        //   "animate-flicker"
        // ],
        label: 'Transition',
        // defaultFontSelect: ARRAY_TRANSITIONS[0],
        default: 'popcorn-none',
      },
      scripts: {
        onStart: '',
        onEnd: '',
      },
    },
  });
}(window.Popcorn));
