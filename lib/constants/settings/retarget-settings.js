import { POPCORN_ELEMENT_TYPES } from '../popcorn';

export const INITIAL_VALUES = {
  type: POPCORN_ELEMENT_TYPES.RETARGET,
  innerTop: 0,
  innerLeft: 0,
  transition: 'popcorn-fade-in',
  fontColor: '#ffffff',
  backgroundColor: '#000000',
  privacyDisclaimer: 'By opting in you are giving us permission to reach out to you concerning this service. We will not share your information or spam.',
  elements:
    [{
      type: 'email',
      label: 'Email',
      token: 'EMAIL',
    }],
};
