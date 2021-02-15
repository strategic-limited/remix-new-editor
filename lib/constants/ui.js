import { LIBRARY_TABS } from './library';
import { LOWER_THIRDS_TABS } from './lowerThirds';

import folderIcon from '../../public/static/svgImages/header/folder.svg';
import outIcon from '../../public/static/svgImages/header/out.svg';
import collaborateIcon from '../../public/static/svgImages/header/collaborate.svg';
import questionIcon from '../../public/static/svgImages/header/question.svg';
import newProjectIcon from '../../public/static/svgImages/menu/new-project.svg';
import makeCopyIcon from '../../public/static/svgImages/menu/make-copy.svg';
import renameProjectIcon from '../../public/static/svgImages/menu/rename-project.svg';
import watchVideoIcon from '../../public/static/svgImages/menu/watch-video.svg';
import archiveIcon from '../../public/static/svgImages/menu/archive.svg';

import { STICKERS_TABS } from './stickers';
import { JSON_TRANSITION_TABS } from './jsonTransition';
import saveIcon from '../../public/static/svgImages/menu/save.svg';
import saveAsIcon from '../../public/static/svgImages/menu/save-as.svg';

import undoEraser from '../../public/static/svgImages/image-editor/undo-eraser.svg';
import redoEraser from '../../public/static/svgImages/image-editor/redo-eraser.svg';
import cancelEraser from '../../public/static/svgImages/image-editor/cancel-eraser.svg';
import zoomInEraser from '../../public/static/svgImages/image-editor/zoom-in-eraser.svg';
import zoomOutEraser from '../../public/static/svgImages/image-editor/zoom-out-eraser.svg';
import fullScreenEraser from '../../public/static/svgImages/image-editor/full-screen-eraser.svg';

import { STICKERS_TABS } from './stickers';
import { JSON_TRANSITION_TABS } from './jsonTransition';
import { SAVE_PROJECT_MODAL } from './modals';

export const WINDOW_TYPES = {
  SETTING: 'setting',
  ANIMATION: 'animation',
  RECORDER: 'recorder',
  ...LIBRARY_TABS,
  ...STICKERS_TABS,
  ...LOWER_THIRDS_TABS,
  CTA: 'call-to-action',
  TEXT_TO_SPEECH: 'text-to-speech',
  BLEND_MODE_LIBRARY: 'blend-mode-library',
  GIF: 'gif',
  STICKER: 'sticker',
};

export const SCREEN_RATIO = {
  ...JSON_TRANSITION_TABS,
};

export const ACTION_LOGOUT = 'logout';
export const ACTION_NEW_PROJECT = 'new_project';
export const ACTION_MAKE_COPY = 'make_copy';
export const ACTION_RENAME_PROJECT = 'rename_project';
export const ACTION_WATCH_VIDEO = 'watch_video';
export const ACTION_ARCHIVE = 'archive';
export const ACTION_SAVE_PROJECT = 'save_project';
export const ACTION_CANCEL_ERASER = 'cancel-eraser';
export const ACTION_UNDO_ERASER = 'undo-eraser';
export const ACTION_REDO_ERASER = 'redo-eraser';
export const ACTION_ZOOM_IN_ERASER = 'zoom-in-eraser';
export const ACTION_ZOOM_OUT_ERASER = 'zoom-out-eraser';
export const ACTION_ZOOM_RESET_ERASER = 'zoom-reset-eraser';

export const USER_MENU_ITEMS = (common) => [
  {
    title: common.whiteLabelManager.domain === 'videoremix.io' ? 'Projects and Courses' : 'Projects',
    icon: folderIcon,
    url: `${common.prefixes.projects}.${common.whiteLabelManager.domain || common.whiteLabel.devDefault}`,
    tooltip: 'Click to access your saved projects and Strategy Courses.',
    isTooltip: true,
  },
  { title: 'Sign Out', icon: outIcon, action: ACTION_LOGOUT },
  {
    title: 'Smart Academy',
    icon: collaborateIcon,
    url: `${common.whiteLabel.learnDefault}`,
    tooltip: 'Click to access Smart Academy Courses.',
    isTooltip: true,
  },
  {
    title: 'Help',
    icon: questionIcon,
    url: `${common.whiteLabel.helpUrl}`,
  },
];

export const SIDEBAR_MENU_ITEMS = (modified, common, isSuperAdmin) => [
  { title: 'Save', icon: saveIcon, action: ACTION_SAVE_PROJECT },
  { title: 'Save as', icon: saveAsIcon, action: SAVE_PROJECT_MODAL, display: isSuperAdmin },
  { title: 'Rename the project', icon: renameProjectIcon, action: ACTION_RENAME_PROJECT },
  { title: 'Create a new project', icon: newProjectIcon, action: ACTION_NEW_PROJECT },
  { title: 'Make a copy', icon: makeCopyIcon, action: ACTION_MAKE_COPY },
  { title: 'Watch the video', icon: watchVideoIcon, action: ACTION_WATCH_VIDEO },
  {
    title: 'Archive',
    icon: archiveIcon,
    action: ACTION_ARCHIVE,
    disabled: modified,
    url: `${common.prefixes.projects}.${common.whiteLabelManager.domain || common.whiteLabel.devDefault}`,
  },
];

export const TOOLBARS = {
  MEDIA: 'media',
  ELEMENTS: 'elements',
  PRODUCE: 'produce',
};

export const PRODUCE_TABS = {
  SETTINGS: 'settings',
  PRODUCE: 'produce',
};

export const HEADER_ACTIONS = {
  SAVE: 'save',
  UNDO: 'undo',
  REDO: 'redo',
};

export const IMAGE_ERASER_ACTIONS = [
  {
    label: 'Undo',
    icon: undoEraser,
    action: ACTION_UNDO_ERASER,
  },
  {
    label: 'Redo',
    icon: redoEraser,
    action: ACTION_REDO_ERASER,
  },
  {
    label: 'Cancel all',
    icon: cancelEraser,
    action: ACTION_CANCEL_ERASER,
  },
];

export const IMAGE_ERASER_ZOOM = [
  {
    icon: zoomInEraser,
    action: ACTION_ZOOM_IN_ERASER,
  },
  {
    icon: zoomOutEraser,
    action: ACTION_ZOOM_OUT_ERASER,
  },
  {
    icon: fullScreenEraser,
    action: ACTION_ZOOM_RESET_ERASER,
  },
];

export const LOADING_COLOR = '#888898';
