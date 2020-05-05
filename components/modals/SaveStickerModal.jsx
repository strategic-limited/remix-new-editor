import React, { useState } from 'react';

import PropTypes from '../../lib/PropTypes';
import { STICKERS_TABS } from '../../lib/constants/stickers';

import useUIStore from '../hooks/useUIStore';
import useMediaStore from '../hooks/useMediaStore';

import FieldBuilder from '../form/FieldBuilder';
import { LibrarySpinner } from '../media/Loader';
import { showError, showSuccess } from '../../lib/services/alertService';

const SaveStickerModal = ({ options: { url, preview }, handleClose }) => {
  const { jsonAsset } = useMediaStore();
  const { secondaryWindowType: activeKind } = useUIStore();

  const [kindInput, setKindInput] = useState({
    value: activeKind,
    label: activeKind,
  });
  const [previewInput, setPreviewInput] = useState(preview);
  const [nameInput, setNameInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const kindArr = [];
  Object.keys(STICKERS_TABS).forEach(item => {
    kindArr.push({ value: STICKERS_TABS[item].value, label: STICKERS_TABS[item].label });
  });

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const data = await jsonAsset({ url, preview }, kindInput.value);
      handleClose();
      showSuccess('Saved!');
    } catch (e) {
      setIsLoading(false);
      showError(e.message);
    }
  };

  return (
    <div className="save-as-modal">
      <FieldBuilder
        name="kind"
        type="select"
        items={kindArr}
        value={kindInput}
        className="save-sticker__field"
        onChange={value => setKindInput({ value: value.kind, label: value.kind })}
      />

      <FieldBuilder
        name="preview"
        type="input"
        value={previewInput}
        onChange={value => setPreviewInput(value.preview)}
        placeholder="Preview"
        className="save-sticker__field"
      />

      <FieldBuilder
        name="name"
        type="input"
        value={nameInput}
        onChange={value => setNameInput(value.name)}
        placeholder="Name"
        className="save-sticker__field"
      />

      <FieldBuilder
        name="url"
        type="input"
        value={url}
        placeholder="Url"
        disabled
        className="save-sticker__field"
      />

      <button
        className="save-sticker__button"
        onClick={handleSave}
      >
        {isLoading ? <LibrarySpinner /> : <span>Save</span>}
      </button>
    </div>
  );
};

SaveStickerModal.propTypes = {
  options: PropTypes.shape({
    url: PropTypes.string.isRequired,
    preview: PropTypes.string,
  }).isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default SaveStickerModal;
