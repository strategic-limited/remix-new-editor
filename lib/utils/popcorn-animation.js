import {
  animations,
  ANIMATION_TYPES,
  ANIMATED_CLASS,
  INFINITE_CLASS,
  NONE_CLASS, OVERFLOW_NONE_CLASS,
} from '../constants/animations';
import { removeClass, addClass, on, off } from './popcorn-helper';

const animationValuesIn = animations[ANIMATION_TYPES.IN].map(item => item.value);
const animationValuesOut = animations[ANIMATION_TYPES.OUT].map(item => item.value);

const removeAnimation = (container, options, animationType) => {
  if (options.animation[animationType]) {
    removeClass(container, options.animation[animationType].type);
  }
};

const isRetarget = (trackEvent) => trackEvent.type === 'retargetForm';

export const animationStart = (options) => {
  const { _container: animationContainer } = options;
  if (!animationContainer) {
    return;
  }
  removeAnimation(animationContainer, options, ANIMATION_TYPES.IDLE);
  removeAnimation(animationContainer, options, ANIMATION_TYPES.OUT);
  on(animationContainer);

  if (options.animation.in && options.animation.in.type !== NONE_CLASS) {
    removeClass(animationContainer, INFINITE_CLASS);

    addClass(animationContainer, ANIMATED_CLASS);
    addClass(animationContainer, options.animation.in.type);

    animationContainer.addEventListener('animationend', (e) => {
      const { animationName } = e;
      if (animationValuesIn.includes(animationName)) {
        animationContainer.classList.remove(options.animation.in.type);
        if (options.animation.idle) {
          addClass(animationContainer, options.animation.idle.type);
          animationContainer.classList.add(INFINITE_CLASS);
        }
      }
    });
  } else if (options.animation.idle && options.animation.idle.type !== NONE_CLASS) {
    addClass(animationContainer, INFINITE_CLASS);
    addClass(animationContainer, ANIMATED_CLASS);
    addClass(animationContainer, options.animation.idle.type);
  }
};
export const formAnimationStart = (trackEvent, zindex = 1001) => {
  const { _container: animationContainer } = trackEvent;
  if (!animationContainer) {
    return;
  }
  const props = isRetarget(trackEvent) ? trackEvent.options : trackEvent;
  removeAnimation(animationContainer, props, ANIMATION_TYPES.OUT);
  trackEvent._el.forEach(el => {
    off(el);
  });
  on(animationContainer.firstChild);
  on(animationContainer);

  if (props.animation.in && props.animation.in.type !== NONE_CLASS) {
    addClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);
    addClass(animationContainer, ANIMATED_CLASS);
    addClass(animationContainer, props.animation.in.type);

    const animationEnd2 = (e) => {
      const { animationName, srcElement } = e;
      if (srcElement.id === animationContainer.id && animationValuesIn.includes(animationName)) {
        animationContainer.removeEventListener('animationend', animationEnd2);
        animationContainer.classList.remove(animationName);
        animationContainer.classList.remove(props.animation.in.type);
        animationContainer.classList.remove(ANIMATED_CLASS);
        animationContainer.style.zIndex = '1299';
        animationContainer.style.display = 'flex';
        animationContainer.style.visibility = 'visible';
        trackEvent._el.forEach(el => {
          const animationEnd1 = (e1) => {
            const { animationName: name, srcElement: src } = e1;
            if (src.id === e1.id && animationValuesIn.includes(name)) {
              e1.removeEventListener('animationend', animationEnd1);
              e1.classList.remove(name);
              e1.classList.remove(props.animation.in.type);
              removeClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);
            }
          };

          on(el);
          addClass(el, props.animation.in.type);
          addClass(el, ANIMATED_CLASS);
          el.addEventListener('animationend', animationEnd1);
        });
      }
    };

    animationContainer.addEventListener('animationend', animationEnd2);
  } else {
    trackEvent._el.forEach(el => on(el));
    animationContainer.style.zIndex = zindex;
    animationContainer.style.display = 'flex';
    animationContainer.style.visibility = 'visible';
  }
};

export const animationEnd = (options) => {
  const { _container: animationContainer } = options;
  if (!animationContainer) {
    return;
  }

  if (options.animation.out && options.animation.out.type !== NONE_CLASS) {
    removeAnimation(animationContainer, options, ANIMATION_TYPES.IN);
    removeAnimation(animationContainer, options, ANIMATION_TYPES.IDLE);

    removeClass(animationContainer, INFINITE_CLASS);
    addClass(animationContainer, ANIMATED_CLASS);

    animationContainer.classList.add(options.animation.out.type);

    animationContainer.addEventListener('animationend', (e) => {
      const { animationName } = e;
      if (animationValuesOut.includes(animationName)) {
        animationContainer.classList.remove(options.animation.out.type);
        if (options.animation.idle) {
          addClass(animationContainer, options.animation.idle.type);
          animationContainer.classList.add(INFINITE_CLASS);
        }
        off(animationContainer);
      }
    });
  } else {
    off(animationContainer);
  }
};

export const formAnimationEnd = (trackEvent) => {
  const { _container: animationContainer } = trackEvent;
  if (!animationContainer) {
    return;
  }
  const props = isRetarget(trackEvent) ? trackEvent.options : trackEvent;
  if (props.animation.out && props.animation.out.type !== NONE_CLASS) {
    let waitingCount = trackEvent._el.length;

    const { _container: container } = trackEvent;

    removeAnimation(container, props, ANIMATION_TYPES.OUT);
    removeAnimation(container, props, ANIMATION_TYPES.IN);
    addClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);

    const animationEnd2 = (e) => {
      const { animationName, srcElement } = e;
      if (srcElement.id === container.id && animationValuesOut.includes(animationName)) {
        container.removeEventListener('animationend', animationEnd2);
        container.classList.remove(animationName);
        container.classList.remove(props.animation.out.type);
        container.classList.remove(ANIMATED_CLASS);
        container.style.zIndex = '-9999';
        container.style.visibility = 'hidden';
        removeClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);
      }
    };
    trackEvent._el.forEach(el => {
      removeAnimation(el, props, ANIMATION_TYPES.OUT);
      removeAnimation(el, props, ANIMATION_TYPES.IN);
      addClass(el, props.animation.out.type);
      addClass(el, ANIMATED_CLASS);
      const animationEnd1 = (e) => {
        const { animationName, srcElement } = e;
        if (srcElement.id === el.id && animationValuesOut.includes(animationName)) {
          waitingCount -= 1;
          el.removeEventListener('animationend', animationEnd1);
          el.classList.remove(animationName);
          el.classList.remove(props.animation.out.type);
          off(el);
          if (!waitingCount) {
            container.classList.add(props.animation.out.type);
            addClass(container, ANIMATED_CLASS);
            container.addEventListener('animationend', animationEnd2);
          }
        }
      };
      el.addEventListener('animationend', animationEnd1);
    });
  } else {
    off(animationContainer);
    animationContainer.style.zIndex = '-9999';
    animationContainer.style.visibility = 'hidden';
  }
};

export const updateIn = (trackEvent, options) => {
  if (options.animation.in) {
    if (trackEvent.animation.in && trackEvent.animation.in.type === options.animation.in.type) {
      return;
    }
    const { _container: container } = trackEvent;
    removeAnimation(container, trackEvent, ANIMATION_TYPES.IN);
    removeAnimation(container, trackEvent, ANIMATION_TYPES.IDLE);

    addClass(container, ANIMATED_CLASS);
    removeClass(container, INFINITE_CLASS);

    container.classList.add(options.animation.in.type);

    container.addEventListener('animationend', (e) => {
      const { animationName } = e;
      if (animationValuesIn.includes(animationName)) {
        container.classList.remove(animationName);
        container.classList.remove(options.animation.in.type);
        if (trackEvent.animation.idle) {
          container.classList.add(INFINITE_CLASS);
          container.classList.add(trackEvent.animation.idle.type);
        }
      }
    });
    trackEvent.animation = trackEvent.animation
      ? { ...trackEvent.animation, in: options.animation.in }
      : { in: options.animation.in };
  }
};
export const formUpdateIn = (trackEvent, options) => {
  const props = isRetarget(trackEvent) ? trackEvent.options : trackEvent;
  if (options.animation.in) {
    if (props.animation.in && props.animation.in.type === options.animation.in.type) {
      return;
    }

    const { _container: container } = trackEvent;
    const animationEnd2 = (e) => {
      const { animationName, srcElement } = e;
      if (srcElement.id === container.id && animationValuesIn.includes(animationName)) {
        container.removeEventListener('animationend', animationEnd2);
        container.classList.remove(animationName);
        container.classList.remove(options.animation.in.type);
        container.classList.remove(ANIMATED_CLASS);
        trackEvent._el.forEach(el => {
          const animationEnd1 = (e1) => {
            const { animationName: name, srcElement: src } = e1;
            if (src.id === e1.id && animationValuesIn.includes(name)) {
              e1.removeEventListener('animationend', animationEnd1);
              e1.classList.remove(name);
              e1.classList.remove(options.animation.in.type);
              removeClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);
            }
          };

          on(el);
          addClass(el, options.animation.in.type);
          addClass(el, ANIMATED_CLASS);
          el.addEventListener('animationend', animationEnd1);
        });
      }
    };
    trackEvent._el.forEach(el => {
      off(el);
      removeAnimation(el, props, ANIMATION_TYPES.IN);
    });
    removeAnimation(container, props, ANIMATION_TYPES.IN);
    addClass(container, ANIMATED_CLASS);
    //
    container.classList.add(options.animation.in.type);
    container.addEventListener('animationend', animationEnd2);
    addClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);
    props.animation = props.animation
      ? { ...props.animation, in: options.animation.in }
      : { in: options.animation.in };
  }
};
export const formUpdateOut = (trackEvent, options) => {
  const props = isRetarget(trackEvent) ? trackEvent.options : trackEvent;
  if (options.animation.out) {
    if (props.animation.out && props.animation.out.type === options.animation.out.type) {
      return;
    }

    let waitingCount = trackEvent._el.length;

    const { _container: container } = trackEvent;

    removeAnimation(container, props, ANIMATION_TYPES.OUT);
    removeAnimation(container, props, ANIMATION_TYPES.IN);
    addClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);

    const animationEnd2 = (e) => {
      const { animationName, srcElement } = e;
      if (srcElement.id === container.id && animationValuesOut.includes(animationName)) {
        container.removeEventListener('animationend', animationEnd2);
        container.classList.remove(animationName);
        container.classList.remove(options.animation.out.type);
        container.classList.remove(ANIMATED_CLASS);
        removeClass(trackEvent._formScrollable, OVERFLOW_NONE_CLASS);
        trackEvent._el.forEach(el => {
          on(el);
        });
      }
    };
    trackEvent._el.forEach(el => {
      removeAnimation(el, props, ANIMATION_TYPES.OUT);
      removeAnimation(el, props, ANIMATION_TYPES.IN);
      addClass(el, options.animation.out.type);
      addClass(el, ANIMATED_CLASS);
      const animationEnd1 = (e) => {
        const { animationName, srcElement } = e;
        if (srcElement.id === el.id && animationValuesOut.includes(animationName)) {
          waitingCount -= 1;
          el.removeEventListener('animationend', animationEnd1);
          el.classList.remove(animationName);
          el.classList.remove(options.animation.out.type);
          off(el);
          if (!waitingCount) {
            container.classList.add(options.animation.out.type);
            addClass(container, ANIMATED_CLASS);
            container.addEventListener('animationend', animationEnd2);
          }
        }
      };
      el.addEventListener('animationend', animationEnd1);
    });

    if (trackEvent.type === 'retargetForm') {
      trackEvent.options.animation = trackEvent.options.animation
        ? { ...trackEvent.options.animation, out: options.animation.out }
        : { out: options.animation.out };
    } else {
      trackEvent.animation = trackEvent.animation
        ? { ...trackEvent.animation, out: options.animation.out }
        : { out: options.animation.out };
    }
  }
};
export const updateIdle = (trackEvent, options) => {
  if (options.animation.idle) {
    if (trackEvent.animation.idle
      && trackEvent.animation.idle.type === options.animation.idle.type) {
      return;
    }
    const { _container: container } = trackEvent;
    addClass(container, ANIMATED_CLASS);
    addClass(container, INFINITE_CLASS);

    removeAnimation(container, trackEvent, ANIMATION_TYPES.IDLE);

    container.classList.add(options.animation.idle.type);
    trackEvent.animation = trackEvent.animation
      ? { ...trackEvent.animation, idle: options.animation.idle }
      : { idle: options.animation.idle };
  }
};

export const updateOut = (trackEvent, options) => {
  if (options.animation.out) {
    if (trackEvent.animation.out && trackEvent.animation.out.type === options.animation.out.type) {
      return;
    }
    const { _container: container } = trackEvent;
    removeClass(container, INFINITE_CLASS);
    addClass(container, ANIMATED_CLASS);
    removeAnimation(container, trackEvent, ANIMATION_TYPES.OUT);
    removeAnimation(container, trackEvent, ANIMATION_TYPES.IDLE);

    container.classList.add(options.animation.out.type);

    container.addEventListener('animationend', (e) => {
      const { animationName } = e;
      if (animationValuesOut.includes(animationName)) {
        container.classList.remove(animationName);
        container.classList.remove(options.animation.out.type);
        if (trackEvent.animation.idle) {
          container.classList.add(INFINITE_CLASS);
          container.classList.add(trackEvent.animation.idle.type);
        }
      }
    });
    trackEvent.animation = trackEvent.animation
      ? { ...trackEvent.animation, out: options.animation.out }
      : { out: options.animation.out };
  }
};
