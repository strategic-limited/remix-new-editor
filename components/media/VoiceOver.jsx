import React, { useRef, useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import CloseButton from '../common/CloseButton';
import useUIStore from '../hooks/useUIStore';
import { socket } from '../../globals/socket-io';
import config from '../../config/config';

const VoiceOver = observer(() => {
  const refSelect = useRef();
  const refStandard = useRef();
  const refText = useRef();
  const refButton = useRef();
  const { toggleRightBlock, isTimelineOpen } = useUIStore();
  const [state, setState] = useState();
  const url = config.backend.pollyUrl;
  const auth = Buffer.from(`${config.backend.clientId}:${config.backend.clientSecret}`).toString('base64');


  const handleClose = () => toggleRightBlock(false);
  const btnClick = () => {
    const xmlhttp = new XMLHttpRequest();
    xmlhttp.open('POST', url);
    xmlhttp.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
    xmlhttp.setRequestHeader('Authorization', `Client ${auth}`);
    const params = {
      text: refText.current.value,
      engine: refStandard.current.value,
      voice: refSelect.current.value,
      client_id: config.backend.clientId,
      client_secret: config.backend.clientSecret,
    };
    xmlhttp.send(JSON.stringify(params));
  };

  useEffect(() => {
    subscribeToSocketEvent(handleSocketEvent);
  });

  const subscribeToSocketEvent = handler => {
    socket.instance.on('voice-over-ready', (event) => {
      handler(event.url);
    });
  };

  const handleSocketEvent = (msg) => {
    setState(msg);
  };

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
              <select ref={refSelect} className="voice-over-select">
                <option selected value="Salli">Salli, Female</option>
                <option value="Joanna">Joanna, Female</option>
              </select>
            </div>
            <div className="voice-over-select-wrapper">
              <label>Voice</label>
              <select ref={refSelect} className="voice-over-select" id="voice-over-select">
                <option selected value="Salli">Salli, Female</option>
                <option value="Joanna">Joanna, Female</option>
                <option value="Ivy">Ivy, Female</option>
                <option value="Kendra">Kendra, Female</option>
                <option value="Kimberly">Kimberly, Female</option>
                <option value="Matthew">Matthew, Male</option>
                <option value="Justin">Justin, Male</option>
                <option value="Joey">Joey, Male</option>
              </select>
            </div>
            <div className="voice-over-radio-group">
              <div className="voice-over-check">
                <label htmlFor="standard">Standart Voice</label>
                <input
                  ref={refStandard}
                  className="voice-over-engine"
                  value="standard"
                  type="radio"
                  id="standard"
                  checked="true"
                  name="voice"
                />
              </div>
              <div className="voice-over-check">
                <label htmlFor="pro">PRO Voice</label>
                <input
                  className="voice-over-engine"
                  value="standard"
                  type="radio"
                  id="pro"
                  name="voice"
                />
              </div>
            </div>
            <button className="btn-custom">Personalize Voice</button>
          </div>
          <div className="voice-over-right">
            <div className="voice-over-text-wrapper">
              <label htmlFor="voice-over-text">Text</label>
              <textarea
                ref={refText}
                className="voice-over-text"
                id="voice-over-text"
                cols="10"
                rows="5"
              />
            </div>
            <div className="voice-over-btn-group">
              <button className="btn-custom">GET VOICE</button>
              <button className="btn-custom">Open Library</button>
            </div>
          </div>
        </div>
        {/*<input ref={refButton} id="voice-over-submit-button" type="submit" value="get voice" className="voice-over-submit-button" onClick={btnClick} />*/}
      </div>
      <CloseButton onClick={handleClose} />
    </div>
  );
});

export default VoiceOver;
