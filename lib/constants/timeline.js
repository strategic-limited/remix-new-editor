import { POPCORN_ELEMENT_TYPES, SKIP } from './popcorn';
import AnimatableElement from '../../components/common/timeline/elements/AnimatableElement';
import DefaultElement from '../../components/common/timeline/elements/DefaultElement';
import IconElement from '../../components/common/timeline/elements/IconElement';
import PauseElement from '../../components/common/timeline/elements/PauseElement';

import svgTransitionIcon from '../../public/static/svgImages/transitions/icon-transition.svg';
import svgInfiniteIcon from '../../public/static/svgImages/popcorn/infinite.svg';
import svgSkipIcon from '../../public/static/svgImages/popcorn/skip.svg';

export const TIMELINE_COMPONENTS = {
  [POPCORN_ELEMENT_TYPES.TEXT]: AnimatableElement,
  [POPCORN_ELEMENT_TYPES.LOTTIE_JSON]: DefaultElement,
  [POPCORN_ELEMENT_TYPES.IMAGE]: AnimatableElement,
  [POPCORN_ELEMENT_TYPES.JSON_ANIMATION]: DefaultElement,
  [POPCORN_ELEMENT_TYPES.PERSONALIZED_IMAGE]: DefaultElement,
  [POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION]: IconElement,
  [POPCORN_ELEMENT_TYPES.PAUSE]: PauseElement,
  [POPCORN_ELEMENT_TYPES.SKIP]: IconElement
};

export const TIMELINE_ELEMENT_ICONS = {
  [POPCORN_ELEMENT_TYPES.VIDEO_TRANSITION]: svgTransitionIcon,
  [POPCORN_ELEMENT_TYPES.SKIP]: svgSkipIcon,
};

export const TIMELINE_ELEMENT_DEFAULT_ICONS = {
};

export const TIMELINE_ELEMENT_DEFAULT_FIELD = {
};
