import React, { useState } from 'react';
import { ClickOutsideListener } from 'react-click-outside-listener';
import HelpIcon from '@material-ui/icons/Help';

const HelpIconComponent = (props) => {
  const { message, noPadding, height } = props;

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
            <HelpIcon
              className="help-icon__icon"
              onClick={handleClickOnIcon}
            />
            {openCloud && (
              <div className="help-icon__window">
                {message}
              </div>
            )}
          </div>
        </ClickOutsideListener>
      </div>
  );
};

export default HelpIconComponent;
