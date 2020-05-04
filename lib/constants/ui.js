import { LIBRARY_TABS } from './library';
import { STICKERS_TABS } from './stickers';

export const WINDOW_TYPES = {
  SETTING: 'setting',
  ANIMATION: 'animation',
  ...LIBRARY_TABS,
  ...STICKERS_TABS,
};

export const TOOLBARS = {
  MEDIA: 'media',
  ELEMENTS: 'elements',
  PRODUCE: 'produce',
};

export const PRODUCE_TABS = {
  SETTINGS: 'settings',
  PRODUCE: 'produce',
};
