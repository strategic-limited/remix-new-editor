import React, { useRef, useEffect, useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import CloseButton from '../common/CloseButton';
import useUIStore from '../hooks/useUIStore';
import useMediaStore from '../hooks/useMediaStore';
import { socket } from '../../globals/socket-io';
import config from '../../config/config';
import FormTextArea from '../form/FormTextArea';
import FormSelect from '../form/FormSelect';
import FormRadioButton from '../form/FormRadioButton';
// import SVGInline from 'react-svg-inline';
// import trashIcon from '../../public/static/svgImages/common/trash.svg';
// import svgVoice from '../../public/static/svgImages/common/voice.svg';
// import FormTextField from '../form/FormTextField';
import { VOICES, LANGUAGES } from '../../lib/constants/textToSpeech';

const TextToSpeech = observer(() => {
  const refButton = useRef();
  const { toggleRightBlock, isTimelineOpen } = useUIStore();
  const { postTextToSpeech } = useMediaStore();
  // eslint-disable-next-line no-unused-vars
  const [state, setState] = useState(); // for popup
  const [valueTextarea, setValueTextarea] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [valueSelect, setValueSelect] = useState(2);
  const [voiceSelect, setVoiceSelect] = useState('Salli');
  const [languageSelect, setLanguageSelect] = useState('en-US');
  const [selectVoices, setSelectVoices] = useState(VOICES['en-US']);
  const [valueRadio, setValueRadio] = useState('standard');
  const selectLanguages = LANGUAGES;
  // const selectItems = [
  //   { label: 'First item', value: 1 },
  //   { label: 'Second item', value: 2 },
  //   { label: 'New item', value: 3 },
  // ];
  // const [valueInput, setValueInput] = useState(null)
  //
  // const onChange = v => {
  //   const item = selectItems.filter(item => item.value === v);
  //   setValueSelect(item.value);
  // };

  const handleClose = () => toggleRightBlock(false);

  const getVoice = () => {
    postTextToSpeech(valueRadio, languageSelect, valueTextarea, voiceSelect,
      config.backend.clientId, config.backend.clientSecret);
  };

  useEffect(() => {
    const item = selectLanguages.filter(language => language.value === languageSelect);
    const current = VOICES[item[0].value];
    if (current.length !== 0) {
      setSelectVoices(current);
    }
  }, [languageSelect]);

  useEffect(() => {
    subscribeToSocketEvent(handleSocketEvent);
  });

  const subscribeToSocketEvent = handler => {
    socket.instance.on('text-to-speech-ready', (event) => {
      handler(event.url);
    });
  };

  const handleSocketEvent = (msg) => {
    setState(msg);
  };

  const onVoiceSelect = v => {
    const item = selectVoices.filter(voice => voice.value === v);
    setVoiceSelect(item[0].value);
  };

  const onLanguageSelect = v => {
    const item = selectLanguages.filter(language => language.value === v);
    setLanguageSelect(item[0].value);
  };

  const radioArr = [
    {
      value: 'standard',
      label: 'Standart Voice',
      position: 'Start',
      icon: '',
      checkedIcon: '',
    },
    {
      value: 'neural',
      label: 'PRO Voice',
      position: 'Start',
      icon: '',
      checkedIcon: '',
    },
  ];

  return (
    <div className={classnames('text-to-speech', { 'big-window': !isTimelineOpen })}>
      <div className="text-to-speech__title-wrapper">
        <span className="text-to-speech__title">TEXT TO SPEECH</span>
      </div>
      <div className="text-to-speech__content">
        {/* <div className="text-to-speech__input-wrapper"> */}
        {/* <FormTextField */}
        {/* inputClassName="text-to-speech__input" */}
        {/* type="input" */}
        {/* placeholder="Hello world!" */}
        {/* value={valueInput} */}
        {/* onChange={(v) => setValueInput(v)} */}
        {/* /> */}
        {/* <div className="text-to-speech__input-icon-left"> */}
        {/* <SVGInline */}
        {/* className="icon" */}
        {/* classSuffix="" */}
        {/* svg={svgVoice} */}
        {/* cleanup={['title']} */}
        {/* alt="Remove item" */}
        {/* data-tip="Remove item" */}
        {/* /> */}
        {/* </div> */}
        {/* <div className="text-to-speech__input-icon-right"> */}
        {/* <SVGInline */}
        {/* className="icon" */}
        {/* classSuffix="" */}
        {/* svg={trashIcon} */}
        {/* cleanup={['title']} */}
        {/* alt="Remove item" */}
        {/* data-tip="Remove item" */}
        {/* /> */}
        {/* <button onClick={() => onRemove(item)}
        className="icon icon-button svg-fix" type="button" /> */}
        {/* </div> */}
        {/* </div> */}
        <div className="text-to-speech__options">
          <div className="text-to-speech__left">
            <FormSelect
              label="Language"
              items={selectLanguages}
              className="text-to-speech__select"
              value={languageSelect}
              onChange={(v) => onLanguageSelect(v)}
            />
            <FormSelect
              label="Voice"
              items={selectVoices}
              className="text-to-speech__select"
              value={voiceSelect}
              onChange={(v) => onVoiceSelect(v)}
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
              <div className="text-to-speech__loader" />
              <div className="text-to-speech__btn-group">
                <button ref={refButton} onClick={getVoice} className="btn-custom">GET VOICE</button>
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

export default TextToSpeech;
