import React, { useState } from 'react';
import { observer } from 'mobx-react';

import { SAVE_AS_MODAL } from '../../lib/constants/modals';

import { showError, showSuccess } from '../../lib/services/alertService';

import FormTextField from '../form/FormTextField';
import FormSelect from '../form/FormSelect';
import { LibrarySpinner } from '../media/Loader';

import useProjectStore from '../hooks/useProjectStore';
import useModalStore from '../hooks/useModalStore';

const types = [
  { value: 'textPreset' },
];

const SaveAsModal = observer(() => {
  const [url, setUrl] = useState('');
  const [type, setType] = useState(types[0].value);
  const [isUpload, setIsUpload] = useState(false);

  const { saveAs } = useProjectStore();
  const { closeModal } = useModalStore();

  const handleSave = async () => {
    setIsUpload(true);
    try {
      await saveAs(url, type);
      await closeModal(SAVE_AS_MODAL);
      showSuccess('Saved!');
    } catch (e) {
      setIsUpload(false);
      showError('An error occurred while saving');
    }
  };
  // ToDO Correct Inputs
  return (
    <div className="save-as-modal">
      <FormTextField
        placeholder="Url"
        className="save-as__field"
        value={url}
        onChange={setUrl}
      />
      <FormSelect
        items={types}
        value={type}
        onChange={setType}
        componentClasses={{
          containerClass: 'save-as__field',
        }}
      />
      <button
        className="save-as__button"
        disabled={!type}
        onClick={handleSave}
      >
        {isUpload ? <LibrarySpinner /> : <span>Save</span>}
      </button>
    </div>
  );
});

export default SaveAsModal;
