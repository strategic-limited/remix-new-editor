(function (Popcorn) {

  var
    BASIC_TOKEN = 'WEZLdFZhcnRiSllNNzJTNTo0ajRZdEV1QmEyYmFxckRN',
    DEFAULT_INPUT_FONT_COLOR = '#000000',
    DEFAULT_FORM_FONT_COLOR = '#ffffff',
    DEFAULT_BACKGROUND_COLOR = '#000000',
    DEFAULT_INNER_FONT_COLOR = '#ffffff',
    DEFAULT_BUTTON_BACKGROUND_COLOR  = '#eb5054',
    DEFAULT_BUTTON_FONT_COLOR = '#ffffff',
    DEFAULT_BUTTON_BOTTOM_BORDER_COLOR = '#c85135',
    DEFAULT_BUTTON_BORDER_RADIUS = '1',
    EMAIL_REGEX = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
    WEBHOOK_REGEX = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/,
    PHONE_REGEX = /^(\+[0-9\s]*-?)?(\([0-9\s]*\))?[0-9-.\s]{10,14}$/;

  Popcorn.compose('form', function () {
      var _popcorn;

      function isMobile() {
        return navigator.userAgent.match(/(iPad|iPhone|iPod|Android)/g);
      }

      function create(type) {
        return document.createElement(type);
      }

      function getRgba(color, alpha) {
        if (!color) {
          return;
        }
        return 'rgba('+
          parseInt(color.substring(1, 3), 16) + ',' +
          parseInt(color.substring(3, 5), 16) + ',' +
          parseInt(color.substring(5, 7), 16) +
          ', ' + (alpha ? alpha / 100.0 : 0) + ')';
      }

      function validateValues(regexp, value) {
        var isValid = true;
        value.split(',').map(function (item) { return item.trim(); }).forEach(function(item) {
          if (!regexp.test(item)) {
            isValid = false;
          }
        });
        return isValid;
      }

      function buildFormSubmission(form) {
        var result = {};
        for (var i = 0; i < form.elements.length; i++) {
          var element = form.elements[i];
          if (element.type === 'hidden' || !element.value || !element.getAttribute('name')) {
            continue;
          }
          result[element.getAttribute('name')] = element.value;
        }
        return result;
      }

      function validateFormSubmission(options, submission) {
        var nonemptyValidator = function(val) {
          if (val && val.length > 0) {
            return null;
          }
          return 'value can\'t be empty';
        };
        var validators = {
          singleline:nonemptyValidator,
          multiline: nonemptyValidator,
          email: function(val) {
            if (nonemptyValidator(val)) {
              return nonemptyValidator(val);
            }
            if (!EMAIL_REGEX.test(val)) {
              return 'email format is invalid';
            }
          },
          number: function(val) {
            if (nonemptyValidator(val) || !/^[0-9]*$/.test(val)) {
              return 'value is not a valid number';
            }
          },
          date: nonemptyValidator
        };

        var validationMessage = null;
        options.elements.forEach(function(element) {
          var result = validators[element.type](submission[element.token]);
          if (result) {
            validationMessage = 'Validation failed for ' + element.label + ': ' + result;
          }
        });
        return validationMessage;
      }

      function resumePlayback(options) {
        _popcorn.interactive = true;
        if (options._transitionContainer) {
          options._transitionContainer.classList.remove("on");
          options._transitionContainer.classList.add("off");
        }

        if (options._container) {
          options._container.style.zIndex = '-9999';
          options._container.style.visibility = 'hidden';
        }
      }

      function buildForm(element) {
        var form = document.createElement('form');
        var personalizedTokens = window.digistrats ? window.digistrats.getPersonalizedTokens(true) : {};

        var inner = document.createElement('div');
        inner.classList.add('form-inner');

        var innerHeight = element.options.innerHeight || element.manifest.options.innerHeight.default;
        var innerWidth = element.options.innerWidth || element.manifest.options.innerWidth.default;
        if (!isMobile()) {
          inner.style.width = innerWidth + '%';
          inner.style.height = innerHeight + '%';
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

        var formScrollable = document.createElement('div');
        formScrollable.classList.add('form-scrollable');

        var formScrollableInner = document.createElement('div');
        formScrollableInner.classList.add('form-scrollable-inner');

        if (element.options.brandLogoSrc) {
          var brandLogoHandle = document.createElement('img');
          brandLogoHandle.classList.add('brand-logo');
          brandLogoHandle.setAttribute('src', element.options.brandLogoSrc);
          formScrollableInner.appendChild(brandLogoHandle);
        }

        var fontSheet = document.createElement('link');
        fontSheet.rel = 'stylesheet';
        fontSheet.type = 'text/css';
        element._fontSheet = fontSheet;
        fontSheet.onload = function () {
          element._container.style.fontFamily = element.options.fontFamily;
          element._container.querySelectorAll('button').forEach(function(item) {
            item.style.fontFamily = element.options.fontFamily;
          });
        };

        fontSheet.href = 'https://fonts.googleapis.com/css?family=' +
          element.options.fontFamily.replace(/\s/g, '+') + ':400,700';
        document.head.appendChild(fontSheet);

        var captionHandle = document.createElement('div');
        captionHandle.classList.add('retarget-caption');
        captionHandle.innerText = element.options.caption
          || element.manifest.options.caption.default;
        captionHandle.style.fontSize = (element.options.captionFontSize
          || element.options.fontSize) + '%';
        captionHandle.style.textAlign = element.options.captionAlignment;
        formScrollableInner.appendChild(captionHandle);

        var inputWrapper = document.createElement('div');
        inputWrapper.classList.add('input-wrapper');

        element.options.elements.forEach(function (declaration) {
          var input;
          switch(declaration.type) {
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
              input.addEventListener('input', function () {
                var strippedNumber = input.value.replace(/[^0-9]/g, '');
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
          if (personalizedTokens[declaration.token]) {
            input.setAttribute('value', personalizedTokens[declaration.token]);
          }
          input.setAttribute('placeholder', declaration.label + ' ');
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
          var disclaimerHandle = document.createElement('div');
          disclaimerHandle.classList.add('privacy-disclaimer');
          disclaimerHandle.innerText = element.options.privacyDisclaimer;
          formScrollableInner.appendChild(disclaimerHandle);
        }

        if (element.options.privacyPolicyCaption
          && element.options.privacyPolicyLink) {
          var privacyLinkHandle = document.createElement('a');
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
          form.style.top = (100 - (element.options.height
            || element.manifest.options.height.default)) / 2.0 + '%';
          form.style.left = (100 - (element.options.width
            || element.manifest.options.width.default)) / 2.0 + '%';
          form.style.width = (element.options.width
            || element.manifest.options.width.default) + '%';
          form.style.height = (element.options.height
            || element.manifest.options.height.default) + '%';
        } else {
          form.style.width = form.style.height = '90%';
          form.style.top = form.style.left = '5%';
        }
        if (element.options.backgroundImage) {
          form.style.background = 'url(' + element.options.backgroundImage + ')';
        } else if (element.options.backgroundColor) {
          form.style.background = 'radial-gradient(circle, ' +
            getRgba(element.options.backgroundColor, 7) +
            ' 44%,' + getRgba(element.options.backgroundColor, 80) + ' 90%,' +
            getRgba(element.options.backgroundColor, 100) + ' 100%)';
        }
        form.style.backgroundSize = 'cover';
        ['button', 'input', 'textarea'].forEach(function(type) {
          form.querySelectorAll(type).forEach(function(item) {
            item.style.fontSize = (+element.options.fontSize + (isMobile() ? 50 : 0)) + '%';
          });
        });
        form.style.color = element.options.fontColor;

        form.onsubmit = function() {
          return false;
        };
        ['.buttons-inner > button'].forEach(function(selector) {
          form.querySelectorAll(selector).forEach(function(item) {
            item.style.width = '100%';
            item.style.boxSizing = 'border-box';
            item.style.borderColor = 'transparent';
            item.style.boxShadow = '0px 1px 1px 0px rgba(0, 0, 0, 0.5)';
            if (element.options.btnBottomBorder) {
              item.style.borderBottom = '1px solid '
                + getRgba(element.options.btnBottomBorder, 100);
            }
            item.style.background = element.options.buttonBackground
              ? getRgba(element.options.buttonBackground, 100)
              : DEFAULT_BUTTON_BACKGROUND_COLOR;
            item.style.borderRadius = element.options.buttonBorderRadius + 'px';
            item.style.color = element.options.buttonFontColor;
          });
        });

        submitButton.addEventListener('click', function () {
          if (!document.querySelector("meta[name=project]")) {
            return;
          }
          var makeId = JSON.parse(document.querySelector("meta[name=project]").content).id;
          var formData = buildFormSubmission(form);
          var validationMessage = validateFormSubmission(element.options, formData);
          if (validationMessage) {
            return alert(validationMessage);
          }
          var analyticsWriteKey = document.querySelector("meta[property=analyticsWriteKey]").content;
          var optinXhr = new XMLHttpRequest();
          var OPTIN_ENDPOINT = '//dev-api.vidcloud.io/api/makes/' + makeId + '/opt-in';
          optinXhr.open('POST', OPTIN_ENDPOINT);
          optinXhr.setRequestHeader('Authorization', 'Basic ' + analyticsWriteKey);
          optinXhr.setRequestHeader('Content-Type', 'application/json');
          optinXhr.send(JSON.stringify({
            data: formData,
            source: 'list builder',
          }));
          if (element.options.webhookEnabled && element.options.webhook && validateValues(WEBHOOK_REGEX, element.options.webhook)) {
            var webhookXhr = new XMLHttpRequest();
            webhookXhr.open('POST', element.options.webhook);
            webhookXhr.send(JSON.stringify(formData));
          }
          if (element.options.emailEnabled && element.options.emailAddress && validateValues(EMAIL_REGEX, element.options.emailAddress)) {
            var emailXhr = new XMLHttpRequest();
            if (document.querySelector("meta[name=project]")) {
              var LEAD_ENDPOINT = '//dev-api.vidcloud.io/api/makes/' + makeId + '/lead';
              emailXhr.open('POST', LEAD_ENDPOINT);
              emailXhr.setRequestHeader('Authorization', 'Basic ' + BASIC_TOKEN);
              emailXhr.setRequestHeader('Content-Type', 'application/json');
              emailXhr.send(JSON.stringify({
                to: element.options.emailAddress,
                data: formData,
              }));
            }
          }
          var vidcloud = window.vidcloud;
          if ((vidcloud && vidcloud.config.clickToPhoneCall) &&
            element.options.dialEnabled && element.options.phone && validateValues(PHONE_REGEX, element.options.phone)) {
            if (element.options.callNotifyAddress) {
              if (window.confirm('By clicking here you agree to give this business access to your basic information in order to notify them that you attempted to make a call.\n' +
                'They will receive your name, email address and gender.')) {
                var notifyXhr = new XMLHttpRequest();
                var personalizedTokens = window.digistrats ? window.digistrats.getPersonalizedTokens(true) : {};
                if (document.querySelector("meta[name=project]")) {
                  var NOTIFY_ENDPOINT = '//dev-api.vidcloud.io/api/makes/' + makeId + '/notify';
                  notifyXhr.open('POST', NOTIFY_ENDPOINT);
                  notifyXhr.setRequestHeader('Authorization', 'Basic ' + BASIC_TOKEN);
                  notifyXhr.setRequestHeader('Content-Type', 'application/json');
                  notifyXhr.send(JSON.stringify({
                    to: element.options.callNotifyAddress,
                    type: 'phoneCallAttempt',
                    data: {
                      FIRSTNAME: personalizedTokens['FIRSTNAME'],
                      LASTNAME: personalizedTokens['LASTNAME'],
                      EMAIL: personalizedTokens['EMAIL'],
                      GENDER: personalizedTokens['GENDER'],
                    },
                  }));
                }
                window.open('tel://' + element.options.phone);
              }
            } else {
              window.open('tel://' + element.options.phone);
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

          Object.keys(manifest.options.scripts).forEach(function (key) {
            options.scripts[key] = '';
          });
        } else {
          options.scripts._compiled = options.scripts._compiled || {};

          Object.keys(manifest.options.scripts).forEach(function (key) {
            /*jslint evil: true */
            var fn = new Function('options', options.scripts[key]);
            options.scripts._compiled[key] = function () {
              return fn.apply(fn, [{
                event: options
              }]);
            };
          });
        }
      }

      function onOrientationChange() {
        document.activeElement.blur && document.activeElement.blur();
      }

      return {
        setup: function (element) {
          var
            _outer,
            transition = element.options.transition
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
          'buttonBackground', 'btnBottomBorder', 'fontFamily', 'buttonFontColor']
            .forEach(fillOption);

          element._container = _outer = create('div');
          _outer.style.position = 'absolute';
          _outer.style.background = 'rgba(0, 0, 0, 0.8)';
          _outer.classList.add('retarget-outer-container');
          _outer.style.visibility = 'hidden';

          _outer.style.width = _outer.style.height = '100%';
          _outer.style.top = _outer.style.left = '0';
          _outer.style.zIndex = +element.options.zindex;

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
          element._transitionContainer.classList.add("off");

          element.options.toString = function () {
            return 'List Builder';
          };

          buildScripts(element.options, element.manifest);
        },

        start: function (element) {
          if (element.options._submitted) {
            return;
          }
          var
            container = element._container,
            transitionContainer = element._transitionContainer;

          container.style.zIndex = '9999';
          if (container) {
            container.style.visibility = 'visible';

            // Safari Redraw hack - #3066
            container.style.display = 'none';
            container.style.display = '';
          }

          if (transitionContainer) {
            // Safari Redraw hack - #3066
            var safariHack = function() {
              transitionContainer.style.display = "none";
              transitionContainer.style.display = "";
            };

            transitionContainer.classList.add("on");
            transitionContainer.classList.remove("off");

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
          window.addEventListener("orientationchange", onOrientationChange);
        },

        end: function (element) {
          window.removeEventListener("orientationchange", onOrientationChange);
          _popcorn.interactive = true;

          if (element._transitionContainer) {
            element._transitionContainer.classList.remove("on");
            element._transitionContainer.classList.add("off");
          }

          if (element._container) {
            element._container.style.zIndex = '-9999';
            element._container.style.visibility = 'hidden';
          }

          buildScripts(element.options, element.manifest);
          if (element.options.scripts && element.options.scripts._compiled &&
            element.options.scripts._compiled.onEnd) {
            element.options.scripts._compiled.onEnd();
          }
        },

        update: function (element, options) {
          var formUpdateNeeded = false;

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
            element._container.style.zIndex = element.options.zindex = +options.zindex;
          }
          if (element._container) {
            var form = element._container.querySelector('form');
            var inner = form.querySelector('.form-inner');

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
              form.style.background = 'url(' + options.backgroundImage + ') no-repeat';
            }
            if (options.hasOwnProperty('backgroundColor')) {
              element.options.backgroundColor = options.backgroundColor;
              form.style.background = 'radial-gradient(circle, ' +
                getRgba(options.backgroundColor, 7) + ' 44%,' +
                getRgba(options.backgroundColor, 80) + ' 90%,' +
                getRgba(options.backgroundColor, 100) + ' 100%)';
            }
            if (options.hasOwnProperty('captionFontSize')) {
              element.options.captionFontSize = options.captionFontSize;
              form.querySelector('.retarget-caption').style.fontSize = options.captionFontSize + '%';
            }
            if (options.hasOwnProperty('captionAlignment')) {
              element.options.captionAlignment = options.captionAlignment;
              form.querySelector('.retarget-caption').style.textAlign = options.captionAlignment;
            }
            if (options.hasOwnProperty('innerWidth')) {
              element.options.innerWidth = options.innerWidth;
              inner.style.width = options.innerWidth + '%';
            }
            if (options.hasOwnProperty('innerHeight')) {
              element.options.innerHeight = options.innerHeight;
              inner.style.height = options.height + '%';
            }
            if (options.hasOwnProperty('innerColor')) {
              element.options.innerColor = options.innerColor;
              if (element.options.innerColor) {
                inner.style.background = getRgba(element.options.innerColor,
                  element.options.innerOpacity);
              }
            }
            if (options.hasOwnProperty('innerOpacity')) {
              element.options.innerOpacity = options.innerOpacity;
              if (element.options.innerColor) {
                inner.style.background = getRgba(element.options.innerColor,
                  element.options.innerOpacity);
              }
            }
            if (options.hasOwnProperty('height')) {
              element.options.height = options.height;
              form.style.top = (100 - options.height) / 2.0 + '%';
              form.style.height = options.height + '%';
            }
            if (options.hasOwnProperty('width')) {
              element.options.width = options.width;
              form.style.left = (100 - options.width) / 2.0 + '%';
              form.style.width = options.width + '%';
            }
            if (options.hasOwnProperty('buttonBackground')) {
              element.options.buttonBackground = options.buttonBackground;
              ['.buttons-inner > button'].forEach(function(selector) {
                  form.querySelectorAll(selector).forEach(function(item){
                      item.style.background = getRgba(options.buttonBackground, 100);
                  });
              });
            }
            if (options.hasOwnProperty('buttonFontColor')) {
              element.options.buttonFontColor = options.buttonFontColor;
              ['.buttons-inner > button'].forEach(function(selector) {
                  form.querySelectorAll(selector).forEach(function(item){
                      item.style.color = getRgba(options.buttonFontColor, 100);
                  });
              });
            }
            if (options.hasOwnProperty('buttonBorderRadius')) {
              element.options.buttonBorderRadius = options.buttonBorderRadius;
              ['.buttons-inner > button'].forEach(function(selector) {
                form.querySelectorAll(selector).forEach(function(item){
                  item.style.borderRadius = options.buttonBorderRadius + '%';
                });
              });
            }
            if (options.hasOwnProperty('btnBottomBorder')) {
              element.options.btnBottomBorder = options.btnBottomBorder;
              ['.buttons-inner > button'].forEach(function(selector) {
                  form.querySelectorAll(selector).forEach(function(item) {
                    item.style.borderBottom = '1px solid '+ getRgba(options.btnBottomBorder, 100);
                  });
              });
            }
            if (options.hasOwnProperty('fontColor')) {
              form.style.color = element.options.fontColor = options.fontColor;
              element._container.querySelectorAll('button').forEach(function(item) {
                item.style.fontColor = options.fontColor;
              });
            }
            if (options.hasOwnProperty('fontSize')) {
              element.options.fontSize = options.fontSize;
              ['button', 'input', 'textarea'].forEach(function(type) {
                form.querySelectorAll(type).forEach(function(item) {
                  item.style.fontSize = options.fontSize + '%';
                });
              });
            }
            if (options.hasOwnProperty('fontFamily')) {
              var fontSheet = document.createElement('link');
              fontSheet.rel = 'stylesheet';
              fontSheet.type = 'text/css';
              element.options.fontFamily = options.fontFamily
                || element.manifest.options.fontFamily.default;
              // Store reference to generated sheet for removal later, remove any existing ones
              element._fontSheet = fontSheet;
              fontSheet.onload = function () {
                form.style.fontFamily = options.fontFamily;
                form.querySelectorAll('button').forEach(function(item) {
                  item.style.fontFamily = options.fontFamily;
                });
              };

              fontSheet.href = 'https://fonts.googleapis.com/css?family=' +
                options.fontFamily.replace(/\s/g, '+') + ':400,700';
              document.head.appendChild(fontSheet);
            }
            if (options.hasOwnProperty('webhook')) {
              element.options.webhook = options.webhook;
            }
            if (options.hasOwnProperty('emailAddress')) {
              element.options.emailAddress = options.emailAddress;
            }
          }
        }
      };
    },
    {
      displayName: 'List Builder',
      options: {
        start: {
          elem: 'input',
          type: 'text',
          label: 'In',
          units: 'seconds'
        },
        end: {
          elem: 'input',
          type: 'text',
          units: 'seconds',
          hidden: true
        },
        target: {
          hidden: true
        },
        zindex: {
          hidden: true
        },
        brandLogoSrc: {
          elem: 'input',
          type: 'url',
          label: 'Brand Logo URL'
        },
        enableSkipButton: {
          elem: 'input',
          type: 'checkbox',
          label: 'Enable Skip Button',
          'default': true
        },
        caption: {
          elem: 'input',
          type: 'text',
          label: 'Caption',
          group: 'data',
          default: 'WANT TO PERSONALIZE YOUR VIDEO EXPERIENCE ' +
            'CONFIRM YOUR INFO BELOW'
        },
        elements: {
          label: 'Elements',
          type: 'list',
          elem: 'sortable-list',
          group: 'data',
          default: [{
            type: 'email',
            label: 'Email',
            token: 'EMAIL'
          }]
        },
        privacyDisclaimer: {
          elem: 'input',
          type: 'text',
          label: 'Privacy Disclaimer',
          group: 'data',
          default: 'By opting in you are giving us permission to reach out to you concerning this service. We will not share your information or spam.'
        },
        privacyPolicyCaption: {
          elem: 'input',
          type: 'text',
          label: 'Privacy Policy Label',
          group: 'data'
        },
        privacyPolicyLink: {
          elem: 'input',
          type: 'text',
          label: 'Privacy Policy Link',
          group: 'data'
        },
        width: {
          elem: "input",
          type: "number",
          units: "%",
          label: "Width",
          default: 100
        },
        height: {
          elem: "input",
          type: "number",
          units: "%",
          label: "Height",
          default: 100
        },
        fontFamily: {
          elem: 'select',
          label: 'Font',
          styleClass: '',
          googleFonts: true,
          default: 'Bevan'
        },
        captionFontSize: {
          elem: 'input',
          type: 'number',
          label: 'Caption Font Size',
          default: 76,
          units: '%',
        },
        captionAlignment: {
          elem: "select",
          options: [ "Center", "Left", "Right" ],
          values: [ "center", "left", "right" ],
          label: "Caption Alignment",
          default: "center"
        },
        fontSize: {
          elem: 'input',
          type: 'number',
          label: 'Font Size',
          default: 60,
          units: '%',
        },
        fontColor: {
          elem: 'input',
          type: 'color',
          label: 'Font color',
          default: DEFAULT_FORM_FONT_COLOR,
        },
        innerWidth: {
          elem: "input",
          type: "number",
          units: "%",
          label: "Inner Width",
          default: 90
        },
        innerHeight: {
          elem: "input",
          type: "number",
          units: "%",
          label: "Inner Height",
          default: 80,
        },
        innerColor: {
          elem: 'input',
          type: 'color',
          label: 'Inner Color',
          default: DEFAULT_INNER_FONT_COLOR,
        },
        innerOpacity: {
          elem: 'input',
          type: 'number',
          units: '%',
          label: 'Inner Opacity',
          default: 0,
        },
        backgroundImage: {
          elem: 'input',
          type: 'url',
          label: 'Background Source URL'
        },
        backgroundColor: {
          elem: 'input',
          type: 'color',
          label: 'Background color',
          default: DEFAULT_BACKGROUND_COLOR
        },
        btnText: {
          elem: 'input',
          type: 'text',
          label: 'Submit Button Label',
          group: 'data',
          default: 'Play'
        },
        buttonBackground: {
          elem: 'input',
          type: 'color',
          label: 'Button Background color',
          default: DEFAULT_BUTTON_BACKGROUND_COLOR
        },
        buttonFontColor: {
          elem: 'input',
          type: 'color',
          label: 'Button Font color',
          default: DEFAULT_BUTTON_FONT_COLOR
        },
        buttonBorderRadius: {
          elem: 'input',
          type: 'number',
          label: 'Button border radius',
          default: DEFAULT_BUTTON_BORDER_RADIUS
        },
        btnBottomBorder: {
          elem: 'input',
          type: 'color',
          label: 'Button Bottom Border color',
          default: DEFAULT_BUTTON_BOTTOM_BORDER_COLOR
        },
        webhookEnabled: {
          elem: 'input',
          type: 'checkbox',
          label: 'Webhook Call',
          'default': false,
          group: 'advanced'
        },
        webhook: {
          elem: 'input',
          type: 'text',
          label: 'Webhook Address',
          group: 'advanced'
        },
        dialEnabled: {
          elem: 'input',
          type: 'checkbox',
          label: 'Call Phone Number',
          'default': false,
          group: 'advanced'
        },
        phone: {
          elem: 'input',
          type: 'text',
          label: 'Phone Number',
          group: 'advanced',
          caretField: 'urlCaretOffset',
          labelHint: true,
          integrations: true
        },
        callNotifyAddress: {
          elem: "input",
          type: "text",
          label: "Email to notify about call attempt",
          group: 'advanced',
        },
        verifyWebhook: {
          elem: 'button',
          type: 'button',
          label: 'Test Webhook',
          group: 'advanced'
        },
        emailEnabled: {
          elem: 'input',
          type: 'checkbox',
          label: 'Email Notification',
          'default': false,
          group: 'advanced'
        },
        emailAddress: {
          elem: 'input',
          type: 'text',
          label: 'Notification Address',
          group: 'advanced',
          caretField: 'urlCaretOffset',
        },
        transition: {
          elem: "select",
          options: [ "None",
            "Pop",
            "Fade",
            "Fade In",
            "Fade In Up",
            "Slide Up",
            "Slide Down",
            "Swivel In (Y-axis)",
            "Swivel In (X-axis)",
            "Typing Effect",
            "Blur (White)",
            "Wobble Vertical",
            "Wobble Horizontal",
            "Wobble Diagonal",
            "Pulse (Looped)",
            "Push",
            "Bob",
            "Buzz",
            "Buzz out",
            "Stroke Pulse (Looped)",
            "Flicker"
          ],

          values: [ "popcorn-none",
            "popcorn-pop",
            "popcorn-fade",
            "popcorn-fade-in",
            "popcorn-fade-in-up",
            "popcorn-slide-up",
            "popcorn-slide-down",
            "popcorn-swivel-y",
            "popcorn-swivel-x",
            "popcorn-typing-form",
            "popcorn-blur-w",
            "popcorn-wobble-vertical",
            "popcorn-wobble-horizontal",
            "popcorn-wobble-diagonal",
            "popcorn-pulse",
            "popcorn-push",
            "popcorn-bob",
            "popcorn-buzz",
            "popcorn-buzz-out",
            "popcorn-stroke-pulse",
            "animate-flicker"
          ],

          label: "Transition",
          default: "popcorn-none"
        },
        scripts: {
          onStart: '',
          onEnd: ''
        }
      }
    });
}(window.Popcorn));
