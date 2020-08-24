import React, { useCallback, useMemo } from 'react';
import { observer } from 'mobx-react';
import { useRouter } from 'next/router';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import { Button, ClickAwayListener, Grow, Paper, Popper } from '@material-ui/core';
import { radioButton } from '../lib/constants/windowsLogics';

import { ROUTES } from '../lib/constants/routing';
import {
  ACTION_MAKE_COPY,
  ACTION_NEW_PROJECT,
  ACTION_RENAME_PROJECT,
  ACTION_SAVE_PROJECT,
  ACTION_TO_TRASH,
  ACTION_WATCH_VIDEO,
  PRODUCE_TABS,
  PROJECT_ADMIN_MENU,
  SIDEBAR_MENU_ITEMS,
} from '../lib/constants/ui';

import hamburgerIcon from '../public/static/svgImages/header/hamburger.svg';

import useProjectStore from './hooks/useProjectStore';
import useCommonStore from './hooks/useCommonStore';
import useModalStore from './hooks/useModalStore';

import { showError } from '../lib/services/alertService';
import useUIStore from './hooks/useUIStore';
import { validateBeforeSave } from '../lib/utils/project';
import useUserStore from './hooks/useUserStore';
import { SAVE_PROJECT_MODAL } from '../lib/constants/modals';

const Sidebar = observer(() => {
  const { push } = useRouter();
  const anchorRef = React.useRef(null);
  const [open, setOpen] = React.useState(false);

  const {
    save,
    modified,
    item,
  } = useProjectStore();
  const { openModal } = useModalStore();
  const common = useCommonStore();
  const {
    showProducePanel,
    setInitialView,
    changeRadioButton,
    closeAllWindows,
    openSettings,
  } = useUIStore();
  const { isSuperAdmin } = useUserStore();
  const elements = useMemo(() => [
    ...SIDEBAR_MENU_ITEMS(modified, common),
    ...(isSuperAdmin ? PROJECT_ADMIN_MENU : []),
  ], [modified, openModal, openSettings]);

  const openUrl = (url) => { window.open(url); };

  const saveProject = useCallback(async (options) => {
    try {
      const errors = validateBeforeSave(item);
      if (errors) {
        if (errors && errors.title) {
          changeRadioButton(radioButton.BOTTOM);
          return showProducePanel({ tab: PRODUCE_TABS.SETTINGS });
        } else {
          return showError('The project is not valid.');
        }
      } else {
        closeAllWindows();
        const project = await save();

        if (!modified) {
          if (options === ACTION_MAKE_COPY) {
            openUrl(`/edit?remix=${item._id}`);
          }
          if (options === ACTION_WATCH_VIDEO) {
            openUrl(item.url);
          }
        }
        if (project && project._id) {
          push(
            {
              pathname: ROUTES.edit,
              query: {
                project: project._id,
              },
            },
            undefined,
            {
              shallow: true,
            },
          );
          setInitialView();
        }
      }
    } catch (e) {
      showError(e.message);
    }
  }, [item, save, setInitialView, showProducePanel]);

  const openSettingsMenu = useCallback(() => {
    closeAllWindows();
    changeRadioButton(radioButton.BOTTOM);
    showProducePanel({ tab: PRODUCE_TABS.SETTINGS });
  }, [item, showProducePanel]);

  const handleAction = (arg, options) => {
    setOpen(false);
    switch (arg) {
      case SAVE_PROJECT_MODAL:
        openModal(arg);
        break;
      case ACTION_SAVE_PROJECT:
        saveProject();
        break;
      case ACTION_RENAME_PROJECT:
        openSettingsMenu();
        break;
      case ACTION_NEW_PROJECT:
        window.open('/');
        break;
      case ACTION_MAKE_COPY:
      case ACTION_WATCH_VIDEO:
        saveProject(arg);
        break;
      case ACTION_TO_TRASH:
        if (options.disabled) {
          showError('Project not saved');
        }
        break;
      default:
        if (typeof arg === 'function') {
          arg();
        }
        break;
    }
  };

  const menuButton = buttonItem => (
    <button
      key={`menu-${buttonItem.title}`}
      onClick={() => handleAction(buttonItem.action, buttonItem)}
      className={classnames('menu__item', { inactive: buttonItem.disabled })}
    >
      {buttonItem.icon ? (
        <SVGInline
          className="menu__item-icon"
          classSuffix=""
          svg={buttonItem.icon}
          cleanup={['title']}
          disabled={buttonItem.disabled}
        />
      ) : null}
      {buttonItem.title}
    </button>
  );


  return (
    <div className="flex-vertical-center">
      <div className="project-menu">
        <Button
          className="menu__open"
          ref={anchorRef}
          aria-controls={open ? 'menu-list-grow' : undefined}
          aria-haspopup="true"
          onClick={() => { setOpen(!open); }}
        >
          <SVGInline
            className="icon icon-button"
            classSuffix=""
            svg={hamburgerIcon}
            cleanup={['title']}
          />
        </Button>
        <Popper
          open={open}
          role={undefined}
          transition
          disablePortal
          className="popover"
          placement="bottom-start"
          anchorEl={anchorRef.current}
        >
          {({ TransitionProps, placement: currentPlacement }) => (
            <Grow
              {...TransitionProps}
              style={{ transformOrigin: currentPlacement === 'bottom' ? 'center top' : 'center bottom' }}
            >
              <Paper>
                <ClickAwayListener onClickAway={() => { setOpen(false); }}>
                  <div
                    className="menu__list"
                    id="menu-list-grow"
                  >
                    {elements.map(element => (
                      element.url
                        ? (
                          // eslint-disable-next-line react/jsx-no-target-blank
                          <a key={element.url} href={!element.disabled ? `//${element.url}` : null} target="_blank">
                            {menuButton(element)}
                          </a>
                        )
                        : (menuButton(element))
                    ))}
                  </div>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div>

    </div>
  );
});

export default Sidebar;
