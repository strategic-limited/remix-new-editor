import { useRouter } from 'next/router';
import * as React from 'react';
import { observer } from 'mobx-react';
import SVGInline from 'react-svg-inline';
import { Popper, Button, Grow, ClickAwayListener, Paper } from '@material-ui/core';
import classnames from 'classnames';

import togglerIcon from '../../public/static/svgImages/common/toggler.svg';

import PropTypes from '../../lib/PropTypes';
import {
  ACTION_WATCH_VIDEO,
  ACTION_LOGOUT,
  ACTION_MAKE_COPY,
  ACTION_NEW_PROJECT,
  ACTION_RENAME_PROJECT,
  ACTION_SAVE_PROJECT,
  ACTION_TO_TRASH,
} from '../../lib/constants/ui';
import { SAVE_PROJECT_MODAL } from '../../lib/constants/modals';
import { showError } from '../../lib/services/alertService';

const Menu = observer((
  {
    toggleElement,
    items, className,
    needEndIcon,
    parent,
    placement,
    useButton,
    onClick,
    action,
    openSettings,
    save,
  }) => {
  const anchorRef = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const { push } = useRouter();

  const handleAction = (arg, options) => {
    setOpen(false);
    switch (true) {
      case arg === ACTION_LOGOUT:
        if (window.HelpCrunch) {
          window.HelpCrunch('logout', () => {
            push('/logout');
          });
        } else {
          push('/logout');
        }
        break;
      case arg === SAVE_PROJECT_MODAL:
        action(SAVE_PROJECT_MODAL);
        break;
      case arg === ACTION_SAVE_PROJECT:
        save();
        break;
      case arg === ACTION_RENAME_PROJECT:
        openSettings();
        break;
      case arg === ACTION_NEW_PROJECT:
        window.open('/');
        break;
      case arg === ACTION_MAKE_COPY:
      case arg === ACTION_WATCH_VIDEO:
        save(arg);
        break;
      case arg === ACTION_TO_TRASH:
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
      onClick={onClick
        ? (() => onClick(buttonItem.value)) : (() => handleAction(buttonItem.action, buttonItem))}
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
    <div className={className || ''}>
      {
        useButton
          ? (
            <button
              className="menu__open"
              ref={anchorRef}
              aria-controls={open ? 'menu-list-grow' : undefined}
              aria-haspopup="true"
              onClick={() => setOpen(!open)}
            >
              {toggleElement}
              {needEndIcon && (
                <SVGInline
                  className="toggler-icon"
                  classSuffix=""
                  svg={togglerIcon}
                  cleanup={['title']}
                />
              )}
            </button>
          )
          : (

            <Button
              className="menu__open"
              ref={anchorRef}
              aria-controls={open ? 'menu-list-grow' : undefined}
              aria-haspopup="true"
              onClick={() => { setOpen(!open); }}
              endIcon={needEndIcon ? (
                <SVGInline
                  className="toggler-icon"
                  classSuffix=""
                  svg={togglerIcon}
                  cleanup={['title']}
                />
              ) : null}
            >
              {toggleElement}
            </Button>
          )
      }
      <Popper
        open={open}
        role={undefined}
        transition
        disablePortal
        className="popover"
        placement={placement || 'bottom'}
        anchorEl={parent ? parent.current : anchorRef.current}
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
                  {items.map((item) => (
                    item.url
                      ? (
                        // eslint-disable-next-line react/jsx-no-target-blank
                        <a key={item.url} href={!item.disabled ? `//${item.url}` : null} target="_blank">
                          {menuButton(item)}
                        </a>
                      )
                      : (menuButton(item))
                  ))}
                </div>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </div>
  );
});

Menu.propTypes = {
  className: PropTypes.string,
  toggleElement: PropTypes.node.isRequired,
  parent: PropTypes.shape({ current: PropTypes.any }),
  placement: PropTypes.string,
  needEndIcon: PropTypes.bool,
  items: PropTypes.arrayOrObservableArrayOf(PropTypes.shape({
    title: PropTypes.string.isRequired,
    icon: PropTypes.string,
  })),
  useButton: PropTypes.bool,
  onClick: PropTypes.func,
};

Menu.defaultProps = {
  useButton: false,
};

export default Menu;
