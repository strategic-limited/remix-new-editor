import React, { useEffect, useMemo, useState } from 'react';

import PropTypes from '../../../lib/PropTypes';
import {
  ENGINE_TYPE_VALUES,
  engineType,
  LANGUAGES,
  LANGUAGES_PRO,
  LANGUAGES_VALUES,
  VOICES,
} from '../../../lib/constants/textToSpeech';

import FormSelect from '../../form/FormSelect';
import FormRadioButton from '../../form/FormRadioButton';

const LibraryVoiceFilter = (props) => {
  const {
    languageSelect,
    setLanguageSelect,
    voiceSelect,
    setVoiceSelect,
    valueRadio,
    setValueRadio,
    fetchItems,
  } = props;

  const [isDisabledInput, setIsDisabledInput] = useState(true);

  const languagesList = [
    { label: 'All', value: null },
    ...LANGUAGES,
  ];

  const [selectVoices, setSelectVoices] = useState(VOICES[LANGUAGES_VALUES.ENUS_STANDART]);

  useEffect(() => {
    const item = languagesList.filter(language => language.value === languageSelect);

    let currentVoice;
    if (item[0].value === LANGUAGES_VALUES.ENUS
      && (valueRadio === ENGINE_TYPE_VALUES.STANDART || !valueRadio)) {
      currentVoice = VOICES[LANGUAGES_VALUES.ENUS_STANDART];
    } else if (item[0].value === LANGUAGES_VALUES.ENUS
      && valueRadio === ENGINE_TYPE_VALUES.NEURAL) {
      currentVoice = VOICES[LANGUAGES_VALUES.ENUS_NEURAL];
    } else {
      currentVoice = VOICES[item[0].value];
    }

    if (currentVoice && currentVoice.length) {
      setIsDisabledInput(false);
      setSelectVoices(currentVoice);
      setVoiceSelect(currentVoice[0].value);
      setValueRadio(engineType[0].value);
    } else {
      setValueRadio(null);
      setVoiceSelect(null);
      setIsDisabledInput(true);
    }
  }, [languageSelect]);

  const onLanguageSelect = v => {
    const item = languagesList.filter(language => language.value === v);
    setLanguageSelect(item[0].value);
  };

  const onVoiceSelect = v => {
    const item = selectVoices.filter(voice => voice.value === v);
    setVoiceSelect(item[0].value);
  };

  const itemsRadio = useMemo(() => {
    const modifiedEngineType = engineType.slice();

    if (languageSelect) {
      modifiedEngineType.forEach(item => {
        item.disabled = false;
      });
      // eslint-disable-next-line max-len
      modifiedEngineType[1].disabled = !LANGUAGES_PRO.some(({ value: language }) => language === languageSelect);
    } else {
      modifiedEngineType.forEach(item => {
        item.disabled = true;
      });
    }

    return modifiedEngineType;
  }, [languageSelect]);

  return (
    <div className="library-voice-filter">
      <div className="library-voice-filter__block">
        <div className="library-voice-filter__cell">
          <FormSelect
            label="Language"
            items={languagesList}
            className="text-to-speech__select"
            value={languageSelect}
            onChange={onLanguageSelect}
          />
        </div>
        <div className="library-voice-filter__cell">
          <FormSelect
            label="Voice"
            items={selectVoices}
            className="text-to-speech__select"
            value={voiceSelect}
            onChange={onVoiceSelect}
            disabled={isDisabledInput}
          />
        </div>
      </div>

      <div className="library-voice-filter__types">
        <FormRadioButton
          items={itemsRadio}
          groupName="groupName"
          value={valueRadio}
          onChange={setValueRadio}
        />
      </div>

      <button className="library-voice-filter__btn" onClick={fetchItems}>Filter</button>
    </div>
  );
};

LibraryVoiceFilter.propTypes = {
  languageSelect: PropTypes.string.isRequired,
  voiceSelect: PropTypes.string.isRequired,
  valueRadio: PropTypes.string.isRequired,
  setLanguageSelect: PropTypes.func.isRequired,
  setVoiceSelect: PropTypes.func.isRequired,
  setValueRadio: PropTypes.func.isRequired,
  fetchItems: PropTypes.func.isRequired,
};

export default LibraryVoiceFilter;
