import * as React from 'react';
import { observer } from 'mobx-react';
import SVGInline from 'react-svg-inline';
import { Popper, Button, Grow, MenuItem, MenuList, ClickAwayListener, Paper } from '@material-ui/core';

import togglerIcon from '../../public/static/svgImages/common/toggler.svg';

import PropTypes from '../../lib/PropTypes';

import useUserStore from '../hooks/useUserStore';
import useModalStore from '../hooks/useModalStore';
import { SAVE_AS_MODAL } from '../../lib/constants/modals';

const Menu = observer(({ toggleElement, items, className, needEndIcon, parent, placement }) => {
  const anchorRef = React.useRef(null);
  const [open, setOpen] = React.useState(false);
  const userStore = useUserStore();

  const { currentUser: { authorityLevel } } = userStore;
  const { openModal } = useModalStore();

  const handleAction = (isAdmin) => {
    setOpen(false);

    if (isAdmin) {
      openModal(SAVE_AS_MODAL);
    }
  };

  return (
    <div className={className || ''}>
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
                  {items.map((item) => {
                    if (authorityLevel !== 0 && item.isAdmin) {
                      return;
                    }
                    return (
                      <button
                        key={`menu-${item.title}`}
                        onClick={() => handleAction(item.isAdmin)}
                        className="menu__item"
                      >
                        {item.icon ? (
                          <SVGInline
                            className="meu__item-icon"
                            classSuffix=""
                            svg={item.icon}
                            cleanup={['title']}
                          />
                        ) : null}
                        <span className={item.icon ? 'margin-left-5' : ''}>{item.title}</span>
                      </button>
                    );
                  })}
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
};

export default Menu;
