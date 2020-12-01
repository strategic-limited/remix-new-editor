import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { observer } from 'mobx-react';
import ImageEditor from '@toast-ui/react-image-editor';
import { Box } from '@material-ui/core';

import PropTypes from '../../lib/PropTypes';
import { showError } from '../../lib/services/alertService';
import useMediaStore from '../hooks/useMediaStore';
import ImageButtons from '../imageEditor/ImageButtons';
import FieldBuilder from '../form/FieldBuilder';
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
  const { source } = useMemo(() => imageData, [imageData]);

  const [isRemoveImageBackground, setRemoveImageBackground] = useState();
  const [isMousePress, setMousePress] = useState(false);
  const [oldCoords, setOldCoords] = useState({});
  const [eraserWidth, setEraserWidth] = useState(20);
  const [localImage, setLocalImage] = useState(source);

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

  const handleSaveBgImage = () => {
    const canvas = canvasRef.current;

    if (canvas) {
      const updatedImage = canvas.toDataURL();

      setLocalImage(updatedImage);
      setRemoveImageBackground(false);
    }
  };

  const fillImageCanvas = (ctx) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    const canvasImage = new Image();

    canvasImage.src = localImage;
    canvasImage.crossOrigin = 'Anonymous';
    canvasImage.onload = () => {
      ctx.drawImage(canvasImage, 0, 0, ctx.canvas.width, ctx.canvas.height);
    };
  };

  const onCanvasMouseDown = (event) => {
    setMousePress(true);
    setOldCoords({ x: event.nativeEvent.offsetX, y: event.nativeEvent.offsetY });
  };

  const onCanvasMouseMove = (event) => {
    if (isMousePress) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const x = event.nativeEvent.offsetX;
      const y = event.nativeEvent.offsetY;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 2 * eraserWidth, 0, 2 * Math.PI);
      ctx.fill();

      ctx.lineWidth = eraserWidth;
      ctx.beginPath();
      ctx.moveTo(oldCoords.x, oldCoords.y);
      ctx.lineTo(x, y);
      ctx.stroke();

      setOldCoords({ x, y });
    }
  };

  const onCanvasMouseUp = () => {
    setMousePress(false);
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
              <canvas
                onMouseDown={onCanvasMouseDown}
                onMouseMove={onCanvasMouseMove}
                onMouseUp={onCanvasMouseUp}
                onMouseLeave={onCanvasMouseUp}
                ref={canvasRef}
                width={600}
                height={400}
                className="image-background-canvas"
              />
              <div className="canvas-toolbar">
                <FieldBuilder
                  type="vertical-slider"
                  value={eraserWidth}
                  onChange={(value) => setEraserWidth(Object.values(value)[0])}
                />
              </div>
            </div>
          ) : (
            <ImageEditor
              ref={refEditor}
              includeUI={{
                loadImage: {
                  path: localImage,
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
          saveBgImage={handleSaveBgImage}
          notChanges={Object.keys(oldCoords).length === 0}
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
