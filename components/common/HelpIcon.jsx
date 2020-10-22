import React, { memo } from 'react';
import Tooltip from '@material-ui/core/Tooltip';
import { createMuiTheme, MuiThemeProvider } from '@material-ui/core/styles';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../lib/PropTypes';
import helpIcon from '../../public/static/svgImages/common/help-icon.svg';

const blackCloud = createMuiTheme({
  overrides: {
    MuiTooltip: {
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: '.5em',
        fontSize: '12px',
        fontFamily: 'Proxima Nova',
      },
      arrow: {
        color: 'rgba(0, 0, 0, 0.8)',
      }
    },
  },
});

const TooltipProvider = (props) => {
  const { children } = props;

  return (
    <MuiThemeProvider theme={blackCloud}>
      <Tooltip
        { ...props }
        enterDelay={1000}
        leaveDelay={1}
        arrow
      >
        {children}
      </Tooltip>
    </MuiThemeProvider>
  )
};

const HelpIconComponent = memo((props) => {
  const {
    message,
    children,
    noIcon,
    mouseEntered,
    placement,
    height,
    noPadding,
    padding,
    isInput,
  } = props;

  return (
    <>
      {!noIcon ? (
        <div className="help-icon" style={{ padding: noPadding ? 0 : undefined }}>
          <div
            className={isInput && 'help-icon__input'}
            style={{
              height: noPadding ? '35px' : `${height}px`,
              padding,
            }}
          >
            {mouseEntered && (
              <TooltipProvider
                placement={placement}
                title={message}
              >
                <SVGInline
                  className="help-icon__icon"
                  svg={helpIcon}
                />
              </TooltipProvider>
            )}
          </div>
        </div>
      ) : (
        <TooltipProvider
          placement={placement}
          title={message}
        >
          {children}
        </TooltipProvider>
      )}
    </>
  );
});

HelpIconComponent.propTypes = {
  message: PropTypes.string.isRequired,
  noPadding: PropTypes.bool,
  height: PropTypes.number,
  isTop: PropTypes.bool,
  isLeft: PropTypes.bool,
  mouseEntered: PropTypes.bool,
  noIcon: PropTypes.bool,
  onParentMouseEntered: PropTypes.bool,
  isBottom: PropTypes.bool,
  isTimeline: PropTypes.bool,
  isText: PropTypes.bool,
  padding: PropTypes.string,
  isInput: PropTypes.bool,
  isProduce: PropTypes.bool,
  isLibrary: PropTypes.bool,
};

HelpIconComponent.defaultProps = {
  placement: 'bottom',
};

export default HelpIconComponent;
