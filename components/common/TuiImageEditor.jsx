import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { observer } from 'mobx-react';
import ImageEditor from '@toast-ui/react-image-editor';
import { Box } from '@material-ui/core';

import PropTypes from '../../lib/PropTypes';
import { showError } from '../../lib/services/alertService';
import useMediaStore from '../hooks/useMediaStore';
import ImageButtons from '../imageEditor/ImageButtons';
import { DEFAULT_IMAGE_NAME, BAR_POSITION, BASE_MENU, SIZE } from '../../lib/constants/imageEditor/tuiEditor';


const TuiImageEditor = observer(({
  imageData,
  onImageEdited,
  handleClose,
  startUpload,
  endUpload,
  menu,
}) => {
  const refEditor = useRef();
  const canvasRef = useRef();

  const { uploadMedia } = useMediaStore();

  const [isRemoveImageBackground, setRemoveImageBackground] = useState();
  const { source } = useMemo(() => imageData, [imageData]);

  const onLoadImage = useCallback(async () => {
    if (!refEditor) {
      return;
    }
    const { _graphics: graphics } = refEditor.current.imageEditorInst;
    let media;
    let hasError;
    let image = graphics.toDataURL();
    try {
      startUpload();
      handleClose();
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

  const fillImageCanvas = (ctx) => {
    const canvasImage = new Image();

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    canvasImage.src = source;
    canvasImage.onload = () => {
      ctx.drawImage(canvasImage, 0, 0);
    };
  };

  useEffect(() => {
    if (isRemoveImageBackground && canvasRef) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      fillImageCanvas(context);
    }
  }, [isRemoveImageBackground]);

  return (
    <div className="image-editor-content">
      <Box>
        <div className="canvas-container">
          {isRemoveImageBackground ? (
            <div className="image-background-editor">
              <canvas ref={canvasRef} width={600} height={400} />
              <div>
                LASTIK
              </div>
            </div>
          ) : (
            <ImageEditor
              ref={refEditor}
              includeUI={{
                loadImage: {
                  path: source,
                  name: DEFAULT_IMAGE_NAME,
                },
                menu,
                initMenu: menu[0],
                uiSize: SIZE,
                menuBarPosition: BAR_POSITION,
              }}
              cssMaxHeight={500}
              cssMaxWidth={700}
              usageStatistics={false}
              selectionStyle={{
                cornerSize: 20,
                rotatingPointOffset: 70,
              }}
            />
          )}
        </div>
        <ImageButtons
          openRemoveBg={() => setRemoveImageBackground(!isRemoveImageBackground)}
          uploadFile={onLoadImage}
          handleClose={handleClose}
          isActiveRemoveTab={isRemoveImageBackground}
        />
      </Box>
    </div>
  );
});

TuiImageEditor.defaultProps = {
  menu: BASE_MENU,
};

TuiImageEditor.propTypes = {
  className: PropTypes.string,
  imageData: PropTypes.shape({
    source: PropTypes.string,
    width: PropTypes.number,
    height: PropTypes.number,
  }).isRequired,
  resolution: PropTypes.shape({
    width: PropTypes.number,
    height: PropTypes.number,
  }),
  onImageEdited: PropTypes.func.isRequired,
  startUpload: PropTypes.func.isRequired,
  endUpload: PropTypes.func.isRequired,
};

export default TuiImageEditor;
