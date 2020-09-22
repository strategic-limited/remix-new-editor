import React, { useState } from 'react';
import { ClickOutsideListener } from 'react-click-outside-listener';
import HelpIcon from '@material-ui/icons/Help';
import ProducePanel from "./produce/ProducePanel";
import PropTypes from "../../lib/PropTypes";

const HelpIconComponent = (props) => {
  const { message, noPadding, height, isTop, isLeft, mouseEntered, whiteIcon } = props;

  const [openCloud, setOpenCloud] = useState(false);

  const handleClickOnIcon = (event) => {
    event.stopPropagation();
    setOpenCloud(!openCloud);
  };

  return (
    <div className="help-icon" style={{ padding: noPadding ? 0 : undefined }}>
      <ClickOutsideListener onClickOutside={() => setOpenCloud(false)}>
        <div
          style={{
            height: noPadding ? '35px' : `${height}px` || undefined,
          }}
        >
          {mouseEntered ? (
            <HelpIcon
              className="help-icon__icon"
              style={{
                color: whiteIcon ? 'white' : '#EF5054',
              }}
              onMouseEnter={handleClickOnIcon}
              onMouseLeave={() => setOpenCloud(false)}
            />
          ) : (
            <HelpIcon
              className="help-icon__icon"
              onClick={handleClickOnIcon}
            />
          )}
          {openCloud && (
            <div
              className="help-icon__window"
              style={{
                left: isLeft ? undefined : '100%',
                right: isLeft ? '100%' : undefined,
                top: isTop ? undefined : 0,
                bottom: isTop ? 0 : undefined,
              }}
            >
              {message}
            </div>
          )}
        </div>
      </ClickOutsideListener>
    </div>
  );
};

HelpIconComponent.propTypes = {
  message: PropTypes.string.isRequired,
  noPadding: PropTypes.bool,
  height: PropTypes.number,
  isTop: PropTypes.bool,
  isLeft: PropTypes.bool,
  mouseEntered: PropTypes.bool,
  whiteIcon: PropTypes.bool,
};

export default HelpIconComponent;
