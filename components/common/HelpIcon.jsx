import React, { useState, memo } from 'react';
import { ClickOutsideListener } from 'react-click-outside-listener';
import SVGInline from 'react-svg-inline';
import PropTypes from '../../lib/PropTypes';
import helpIcon from '../../public/static/svgImages/common/help-icon.svg';

const HelpIconComponent = memo((props) => {
  let tooltipTime;

  const {
    message,
    noPadding,
    height,
    isTop,
    isLeft,
    mouseEntered,
    noIcon,
    onParentMouseEntered,
    isBottom,
    isTimeline,
    isText,
    padding,
    isInput,
    isProduce,
    isLibrary,
  } = props;

  const [openCloud, setOpenCloud] = useState(false);

  const handleClickOnIcon = (event) => {
    event.stopPropagation();
    setOpenCloud(!openCloud);
  };

  const handleTooltipMouseEnter = (event) => {
    event.stopPropagation();
    tooltipTime = setTimeout(
      () => setOpenCloud(true), 1000,
    );
  };

  const handleTooltipMouseLeave = () => {
    clearTimeout(tooltipTime);
    setOpenCloud(false);
  };

  const messageCloud = (msg) => (
    <div
      className={`
        ${!isLibrary && `help-icon__window help-icon__window-${isLeft ? 'right' : 'left'}`}
        help-icon__window help-icon__window-${isTimeline && 'timeline'}
        help-icon__window-${isTop ? 'top' : 'normal'}
        ${isLibrary && 'help-icon__window-library'}
        ${isBottom && 'help-icon__window-bottom'}
        ${isText && 'help-icon__window-text'}
        ${isProduce && 'help-icon__window-produce'}
      `}
    >
      {msg}
    </div>
  );

  return (
    <>
      {!noIcon ? (
        <div className="help-icon" style={{ padding: noPadding ? 0 : undefined }}>
          <ClickOutsideListener onClickOutside={() => setOpenCloud(false)}>
            <div
              className={isInput && 'help-icon__input'}
              style={{
                height: noPadding ? '35px' : `${height}px`,
                padding,
              }}
            >
              {mouseEntered ? (
                <SVGInline
                  className="help-icon__icon"
                  onMouseEnter={handleTooltipMouseEnter}
                  onMouseLeave={handleTooltipMouseLeave}
                  svg={helpIcon}
                />
              ) : (
                <SVGInline
                  className="help-icon__icon"
                  onClick={handleClickOnIcon}
                  svg={helpIcon}
                />
              )}
              {openCloud && messageCloud(message)}
            </div>
          </ClickOutsideListener>
        </div>
      ) : (
        <>
          {onParentMouseEntered && messageCloud(message)}
        </>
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

export default HelpIconComponent;
