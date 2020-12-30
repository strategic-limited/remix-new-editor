import React, { useMemo } from 'react';
import { observer } from 'mobx-react';
import TuiImageEditor from '../common/TuiImageEditor';

const TuiImageEditorModal = observer(({ handleClose, options }) => {
  const { imageMeta, ...rest } = useMemo(
    () => options, [options]);

  if (!imageMeta) {
    return null;
  }

  return (
    <div className="image-editor-modal">
      <TuiImageEditor
        imageData={imageMeta}
        handleClose={handleClose}
        {...rest}
      />
    </div>
  );
});

export default TuiImageEditorModal;
