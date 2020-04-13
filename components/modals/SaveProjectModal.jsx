import React, { useState } from 'react';
import { observer } from 'mobx-react';

// import { SAVE_PROJECT_MODAL } from '../../lib/constants/modals';

import { showError, showSuccess } from '../../lib/services/alertService';

import FormTextField from '../form/FormTextField';
import FormSelect from '../form/FormSelect';
import { LibrarySpinner } from '../media/Loader';

import useProjectStore from '../hooks/useProjectStore';
import useModalStore from '../hooks/useModalStore';

const types = [
  { value: 'textPreset' },
];

const SaveProjectModal = observer(() => {
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState(types[0].value);
  const [isUpload, setIsUpload] = useState(false);

  const { saveAs } = useProjectStore();
  const { closeModal } = useModalStore();

  const handleSave = async () => {
    setIsUpload(true);
    try {
      await saveAs(type, url, name);
      await closeModal('save-project');
      showSuccess('Saved!');
    } catch (e) {
      setIsUpload(false);
      showError(e.message);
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
      <FormTextField
        placeholder="Name"
        className="save-as__field"
        value={name}
        onChange={setName}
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

export default SaveProjectModal;
