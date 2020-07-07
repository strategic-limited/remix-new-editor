import React from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import CloseButton from '../common/CloseButton';

import useUIStore from '../hooks/useUIStore';
import FieldBuilder from "../form/FieldBuilder";

const VoiceOver = observer(() => {
  const { toggleRightBlock, isTimelineOpen } = useUIStore();

  const handleClose = () => toggleRightBlock(false);

  return (
    <div className={classnames('voice-over', { 'big-window': !isTimelineOpen })}>
      <div className="voice-over-title-wrapper">
        <span className="voice-over-title">VOICE OVER</span>
      </div>
      <div className="voice-over-content-wrapper">
        <div className="voice-over-input-wrapper">
          <input className="voice-over-input" />
        </div>
        <div className="voice-over-options">
          <div className="voice-over-left">
            <div className="voice-over-select-wrapper">
              <select className="voice-over-select">
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
              </select>
            </div>
            <div className="voice-over-select-wrapper">
              <select className="voice-over-select">
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
              </select>
            </div>
            <div className="voice-over-select-wrapper">
              <span className="text-settings-label">Open Link In</span>
              {/*<FieldBuilder*/}
              {/*  value={linkTarget || fields.linkTarget.default}*/}
              {/*  {...fields.linkTarget}*/}
              {/*  onChange={onChange}*/}
              {/*/>*/}
            </div>
          </div>
          <div className="voice-over-right" />
        </div>
      </div>
      <CloseButton onClick={handleClose} />
    </div>
  );
});

export default VoiceOver;
{ /* <input className="voice-over-input"/> */ }
