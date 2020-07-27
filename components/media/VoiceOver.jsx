import React, { useRef, useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import CloseButton from '../common/CloseButton';
import useUIStore from '../hooks/useUIStore';
import { socket } from '../../globals/socket-io';
import config from '../../config/config';
import FormTextArea from '../form/FormTextArea';
import FormSelect from '../form/FormSelect';
import FormRadioButton from '../form/FormRadioButton';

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

  const [valueTextarea, setValueTextarea] = useState(null)
  const selectItems = [
    { value: 'First item' },
    { value: 'Second item' },
    { value: 'New item' },
  ];
  const radioArr = [
    {
      value: 'item-1',
      label: 'Standart Voice',
      position: 'Start',
      icon: '',
      checkedIcon: ''
    },
    {
      value: 'item-2',
      label: 'PRO Voice',
      position: 'Start',
      icon: '',
      checkedIcon: ''
    }
  ]

  const [valueRadio, setValueRadio] = React.useState('female');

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
            <FormSelect
              items={selectItems}
              className="voice-over-select"
            />
            <FormSelect
              label="Voice"
              items={selectItems}
              className="voice-over-select"
            />
            <FormRadioButton
              items={radioArr}
              groupName="groupName"
              value={valueRadio}
              containerClassName="voice-over-radio-container"
              radioClassName="voice-over-radio"
              onChange={(e) => setValueRadio(e)}
              column
            />
            <button className="btn-custom">Personalize Voice</button>
          </div>
          <div className="voice-over-right">
            <div className="voice-over-text-wrapper">
              <FormTextArea
                label="Text"
                text="text"
                value={valueTextarea}
                onChange={(e) => setValueTextarea(e)}
              />
            </div>
            <div className="voice-over-loader-btn-group-wrapper">
              <div className="voice-over-loader"></div>
              <div className="voice-over-btn-group">
                <button className="btn-custom">GET VOICE</button>
                <button className="btn-custom btn-open-library">Open Library</button>
              </div>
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
