import React, { useMemo, useRef } from 'react';
import { observer } from 'mobx-react';

const { Pixo } = window;

const TuiImageEditorModal = observer(({ handleClose, options }) => {
  const parentRef = useRef();

  const { imageMeta } = useMemo(
    () => options, [options]);

  if (!imageMeta) {
    return null;
  }

  React.useEffect(() => {
    if (parentRef.current) {
      const pixo = new Pixo.Bridge({
        parent: parentRef.current,
        type: 'child',
        apikey: 'kgc5jzskhr40',
        onSave: () => {
          handleClose();
          // onChange(img.toDataURL());
        },
      });

      pixo.edit(imageMeta.source);
    }
  }, [parentRef.current]);

  return (
    <div className="image-editor-modal">
      <div className="pixo-image-editor" ref={parentRef} />
    </div>
  );
});

export default TuiImageEditorModal;
