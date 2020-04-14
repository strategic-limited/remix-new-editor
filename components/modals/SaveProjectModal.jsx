import React, { useState } from 'react';
import { observer } from 'mobx-react';

import { showError, showSuccess } from '../../lib/services/alertService';

import FormTextField from '../form/FormTextField';
import FormSelect from '../form/FormSelect';
import { LibrarySpinner } from '../media/Loader';

import useProjectStore from '../hooks/useProjectStore';

const types = [
  { value: 'textPreset', label: 'TextPreset' },
];

const SaveProjectModal = observer(({ handleClose }) => {
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [type, setType] = useState(types[0]);
  const [isUpload, setIsUpload] = useState(false);

  const { saveAs } = useProjectStore();

  const handleChange = string => {
    types.filter(item => (item.value === string ? setType(item) : ''));
  };

  const handleSave = async () => {
    setIsUpload(true);
    try {
      await saveAs(type.value, url, name);
      await handleClose();
      showSuccess('Saved!');
    } catch (e) {
      setIsUpload(false);
      showError(e.message);
    }
  };
  // ToDO Correct Inputs
  return (
    <div className="save-as-modal">
      <FormSelect
        items={types}
        value={type}
        onChange={handleChange}
        className="save-as__field"
      />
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
      <button
        className="save-as__button"
        disabled={!type.value}
        onClick={handleSave}
      >
        {isUpload ? <LibrarySpinner /> : <span>Save</span>}
      </button>
    </div>
  );
});

export default SaveProjectModal;
