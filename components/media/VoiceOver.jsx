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
// import SVGInline from 'react-svg-inline';
// import trashIcon from '../../public/static/svgImages/common/trash.svg';
// import svgVoice from '../../public/static/svgImages/common/voice.svg';
// import FormTextField from '../form/FormTextField';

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
    socket.instance.on('text-to-speech__ready', (event) => {
      handler(event.url);
    });
  };

  const handleSocketEvent = (msg) => {
    setState(msg);
  };

  const [valueTextarea, setValueTextarea] = useState(null)
  const [valueSelect, setValueSelect] = useState(2)
  const selectItems = [
    { label: 'First item', value: 1 },
    { label: 'Second item', value: 2 },
    { label: 'New item', value: 3 },
  ];
  const onChange = v => {
    const item = selectItems.filter(item => item.value === v)
    setValueSelect(item.value)
  }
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

  const [valueRadio, setValueRadio] = useState('item-1');
  // const [valueInput, setValueInput] = useState(null)

  return (
    <div className={classnames('text-to-speech', { 'big-window': !isTimelineOpen })}>
      <div className="text-to-speech__title-wrapper">
        <span className="text-to-speech__title">VOICE OVER</span>
      </div>
      <div className="text-to-speech__content">
        {/*<div className="text-to-speech__input-wrapper">*/}
          {/*<FormTextField*/}
            {/*inputClassName="text-to-speech__input"*/}
            {/*type="input"*/}
            {/*placeholder="Hello world!"*/}
            {/*value={valueInput}*/}
            {/*onChange={(v) => setValueInput(v)}*/}
          {/*/>*/}
          {/*<div className="text-to-speech__input-icon-left">*/}
            {/*<SVGInline*/}
              {/*className="icon"*/}
              {/*classSuffix=""*/}
              {/*svg={svgVoice}*/}
              {/*cleanup={['title']}*/}
              {/*alt="Remove item"*/}
              {/*data-tip="Remove item"*/}
            {/*/>*/}
          {/*</div>*/}
          {/*<div className="text-to-speech__input-icon-right">*/}
            {/*<SVGInline*/}
              {/*className="icon"*/}
              {/*classSuffix=""*/}
              {/*svg={trashIcon}*/}
              {/*cleanup={['title']}*/}
              {/*alt="Remove item"*/}
              {/*data-tip="Remove item"*/}
            {/*/>*/}
            {/*<button onClick={() => onRemove(item)} className="icon icon-button svg-fix" type="button" />*/}
          {/*</div>*/}
        {/*</div>*/}
        <div className="text-to-speech__options">
          <div className="text-to-speech__left">
            <FormSelect
              items={selectItems}
              className="text-to-speech__select"
              value={valueSelect}
              onChange={ (v) => onChange(v)  }
            />
            <FormSelect
              label="Voice"
              items={selectItems}
              className="text-to-speech__select"
              value={valueSelect}
              onChange={ (v) => onChange(v)  }
            />
            <FormRadioButton
              items={radioArr}
              groupName="groupName"
              value={valueRadio}
              containerClassName="text-to-speech__radio-container"
              radioClassName="text-to-speech__radio"
              onChange={(e) => setValueRadio(e)}
              column
            />
            <button className="btn-custom">Personalize Voice</button>
          </div>
          <div className="text-to-speech__right">
            <div className="text-to-speech__text-wrapper">
              <FormTextArea
                label="Text"
                text="text"
                value={valueTextarea}
                onChange={(e) => setValueTextarea(e)}
                rows="6"
              />
            </div>
            <div className="text-to-speech__loader-btn-group-wrapper">
              <div className="text-to-speech__loader"></div>
              <div className="text-to-speech__btn-group">
                <button className="btn-custom">GET VOICE</button>
                <button className="btn-custom btn-open-library">Open Library</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CloseButton onClick={handleClose} />
    </div>
  );
});

export default VoiceOver;
