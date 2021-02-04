import React, { useCallback, useMemo, useRef } from 'react';
import _ from 'lodash';
import { observer } from 'mobx-react';

import PropTypes from '../../lib/PropTypes';
import { showError } from '../../lib/services/alertService';
import useMediaStore from '../hooks/useMediaStore';

import { BASE_MENU } from '../../lib/constants/imageEditor/tuiEditor';

const BG_COLOR = '#272735';

const PixoImageEditor = observer(({
  imageData,
  onImageEdited,
  handleClose,
  startUpload,
  endUpload,
  noCrop,
}) => {
  const refEditor = useRef();
  const { uploadMedia } = useMediaStore();
  const [open, setOpen] = React.useState(false);

  const { source } = useMemo(() => imageData, [imageData]);

  React.useEffect(() => {
    if (open) {
      const pixoEditor = new window.Pixo.Bridge({
        type: 'modal',
        apikey: '1rdt2n6ctajk',
        // features: noCrop ? _.initial(BASE_MENU) : BASE_MENU,
        // styles: {
        //   propertiespanelbgcolor: BG_COLOR,
        //   actionsmenubgcolor: BG_COLOR,
        //   editmenubgcolor: BG_COLOR,
        //   canvasbgcolor: BG_COLOR,
        //   logosrc: 'none',
        //   css: `
        //     .pixo-editmenu button {
        //       padding: 2vh 0;
        //     }
        //     .pixo-propertypanel-handle {
        //       left: -2rem !important;
        //     }
        //     .pixo-mainarea {
        //       padding-right: 1.5rem;
        //       background-color: ${BG_COLOR}
        //     }
        //   `,
        // },
        onSave: (img) => onLoadImage(img.toDataURL()).then(() => handleClose()),
        onClose: () => handleClose(),
      });

      pixoEditor.edit(source);
    }
  }, [open]);

  const onLoadImage = useCallback(async (image) => {
    if (!refEditor) {
      return;
    }

    let media;
    let hasError;

    try {
      startUpload();
      media = await uploadMedia({ data: image, isCrop: true });
    } catch (e) {
      hasError = true;
      showError(e.message);
    } finally {
      image = media && media.url;
      if (!hasError) {
        onImageEdited(image);
      }
      endUpload();
    }
  }, [refEditor]);

  return <button onClick={() => setOpen(true)}>Open</button>;
});

PixoImageEditor.propTypes = {
  className: PropTypes.string,
  imageData: PropTypes.shape({
    source: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
  }).isRequired,
  onImageEdited: PropTypes.func.isRequired,
  startUpload: PropTypes.func.isRequired,
  endUpload: PropTypes.func.isRequired,
  noCrop: PropTypes.bool.isRequired,
};

PixoImageEditor.defaultProps = {
  noCrop: false,
};

export default PixoImageEditor;
