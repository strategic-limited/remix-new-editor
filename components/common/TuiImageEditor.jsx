import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { observer } from 'mobx-react';
import ImageEditor from '@toast-ui/react-image-editor';
import { Box } from '@material-ui/core';
import SVGInline from 'react-svg-inline';

import ImageButtons from '../imageEditor/ImageButtons';
import useMediaStore from '../hooks/useMediaStore';

import FieldBuilder from '../form/FieldBuilder';
import PropTypes from '../../lib/PropTypes';

import { showError } from '../../lib/services/alertService';
import { DEFAULT_IMAGE_NAME, BAR_POSITION, BASE_MENU, SIZE } from '../../lib/constants/imageEditor/tuiEditor';
import {
  ACTION_ZOOM_IN_ERASER,
  ACTION_ZOOM_OUT_ERASER,
  ACTION_ZOOM_RESET_ERASER,
  IMAGE_ERASER_ACTIONS as eraserActions,
  IMAGE_ERASER_ZOOM as eraserZoom,
} from '../../lib/constants/ui';

import eraserIcon from '../../public/static/images/media/eraser.svg';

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
  const circleCanvasRef = useRef();

  const canvasImage = new Image();

  const { uploadMedia } = useMediaStore();
  const { source } = useMemo(() => imageData, [imageData]);

  const [isRemoveImageBackground, setRemoveImageBackground] = useState(false);
  const [isMousePress, setMousePress] = useState(false);
  const [oldCoords, setOldCoords] = useState({});
  const [eraserWidth, setEraserWidth] = useState(20);
  const [localImage, setLocalImage] = useState(source);
  const [isSoftRound, setSoftRound] = useState(false);
  const [isAlphaBackground, setAlphaBackground] = useState(true);
  const [backgroundColor, setBackgroundColor] = useState('#FFFFFF');
  const [canvasZoomSize, setCanvasZoomSize] = useState(1);
  const [coordsArray, setCoordsArray] = useState([]);
  const [onSaveImage, setOnSaveImage] = useState(false);
  const [coordsStep, setCoordsStep] = useState(0);
  const [steps, setSteps] = useState([]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (canvas) {
      canvas.style.background = !isAlphaBackground ? backgroundColor : null;
    }
  }, [backgroundColor, isAlphaBackground]);

  useEffect(() => {
    if (canvasRef && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      console.info(canvasZoomSize);
      ctx.scale(canvasZoomSize, canvasZoomSize);
    }
  }, [canvasZoomSize]);

  useEffect(() => {
    if (canvasRef.current) {
      fillImageCanvas(canvasRef.current.getContext('2d'));
    }
  }, [canvasZoomSize]);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (canvas && onSaveImage && canvasZoomSize === 1) {
      if (canvas.width === 720) {
        setLocalImage(canvas.toDataURL());
        setRemoveImageBackground(false);
      }
    }
  }, [onSaveImage]);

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

  const drawLine = (x, y, isFill) => {
    const ctx = canvasRef.current.getContext('2d');

    const adaptiveEraserWidth = eraserWidth * canvasZoomSize;

    const adaptiveX = isFill ? (x * canvasZoomSize) : x;
    const adaptiveY = isFill ? (y * canvasZoomSize) : y;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.filter = isSoftRound ? 'blur(2px)' : 'none';

    ctx.beginPath();
    ctx.arc(adaptiveX, adaptiveY, adaptiveEraserWidth / 2, 0, 2 * Math.PI, false);
    ctx.fill();

    ctx.lineWidth = adaptiveEraserWidth;
    ctx.beginPath();
    ctx.moveTo(oldCoords.x, oldCoords.y);
    ctx.lineTo(adaptiveX, adaptiveY);
    ctx.stroke();

    setOldCoords({ x: adaptiveX, y: adaptiveY });
  };

  const drawCircle = (x, y, circleCanvas, circleCtx) => {
    const adaptiveEraserWidth = eraserWidth * canvasZoomSize;

    circleCtx.clearRect(0, 0, circleCanvas.width, circleCanvas.height);
    circleCtx.beginPath();
    circleCtx.arc(x, y, adaptiveEraserWidth / 2, 0, 2 * Math.PI, true);
    circleCtx.strokeStyle = '#FFF';
    circleCtx.lineWidth = 1;
    circleCtx.stroke();
  };

  const fillImageCanvas = (ctx) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    if (!canvasImage.src) {
      canvasImage.src = localImage;
      canvasImage.crossOrigin = 'Anonymous';
      canvasImage.onload = () => {
        ctx.drawImage(canvasImage, 0, 0, ctx.canvas.width, ctx.canvas.height);
      };
    }
  };

  const onCanvasMouseDown = (event) => {
    const x = event.nativeEvent.offsetX * canvasZoomSize;
    const y = event.nativeEvent.offsetY * canvasZoomSize;

    setMousePress(true);
    setOldCoords({ x, y });
  };

  const onCanvasMouseMove = (event) => {
    const circleCanvas = circleCanvasRef.current;
    const circleCtx = circleCanvas.getContext('2d');

    const x = event.nativeEvent.offsetX;
    const y = event.nativeEvent.offsetY;

    if (isMousePress) {
      circleCtx.clearRect(0, 0, circleCanvas.width, circleCanvas.height);
      setCoordsArray([...coordsArray, { x, y }]);
      drawLine(x, y, false);
    } else {
      drawCircle(x, y, circleCanvas, circleCtx);
    }
  };

  const onCanvasMouseUp = () => {
    setMousePress(false);
    setOldCoords({});
    if (coordsArray.length >= 1) {
      setCoordsStep(coordsStep + 1);
      setSteps([...steps, {
        id: coordsStep,
        type: 'coords',
        coords: coordsArray,
      }]);
      setCoordsArray([]);
    }
  };

  const onCanvasMouseLeave = () => {
    const circleCanvas = circleCanvasRef.current;
    const circleCtx = circleCanvas.getContext('2d');

    circleCtx.clearRect(0, 0, circleCanvas.width, circleCanvas.height);

    onCanvasMouseUp();
  };

  const onZoom = (action) => {
    const step = 0.05;
    const minSize = 0.4;
    const maxSize = 1.8;

    switch (action) {
      case ACTION_ZOOM_IN_ERASER:
        if (canvasZoomSize <= maxSize) {
          setCanvasZoomSize(canvasZoomSize + step);
        }
        break;
      case ACTION_ZOOM_OUT_ERASER:
        if (canvasZoomSize >= minSize) {
          setCanvasZoomSize(canvasZoomSize - step);
        }
        break;
      case ACTION_ZOOM_RESET_ERASER:
        if (canvasZoomSize !== 1) {
          setCanvasZoomSize(1);
        }
        break;
      default: break;
    }

    // if (steps) {
    //   for (let i = 0; i < steps.length; i++) {
    //     for (let j = 0; j < steps[i].coords.length; j++) {
    //       const { x, y } = steps[i].coords[j];
    //       drawLine(x, y, canvasZoomSize !== 1);
    //     }
    //   }
    // }
  };

  const handleSaveImage = () => {
    setCanvasZoomSize(1);
    setOnSaveImage(true);
  };

  const eraserBox = () => (
    <div className="image-background-editor">
      <div className="canvas-editor">
        <canvas
          onMouseMove={onCanvasMouseMove}
          onMouseDown={onCanvasMouseDown}
          onMouseUp={onCanvasMouseUp}
          onMouseLeave={onCanvasMouseLeave}
          ref={circleCanvasRef}
          width={720 * canvasZoomSize}
          height={480 * canvasZoomSize}
          className="circle-canvas"
        />
        <canvas
          ref={canvasRef}
          width={720 * canvasZoomSize}
          height={480 * canvasZoomSize}
          className="image-background-canvas"
        />
      </div>
      <div className="canvas-toolbar">
        <div className="canvas-toolbar-undo-redo">
          {eraserActions && eraserActions.map((action) => (
            <div className="canvas-toolbar-undo-redo-action">
              <SVGInline
                svg={action.icon}
                component="button"
                onClick={() => {}}
              />
              <p>{action.label}</p>
            </div>
          ))}
        </div>
        <div className="canvas-toolbar-box">
          <FieldBuilder
            label="Eraser Size"
            type="slider"
            sliderClassName="custom-toolbar-slider"
            inputClassName="custom-toolbar-slider-input"
            labelClassName="custom-toolbar-slider-label"
            min={1}
            value={eraserWidth}
            onChange={(value) => setEraserWidth(Object.values(value)[0])}
          />
          <FieldBuilder
            type="checkbox"
            label="Soft round"
            value={isSoftRound}
            onChange={() => setSoftRound(!isSoftRound)}
            name="softRound"
            floatClassName="canvas-toolbar-box-checkbox"
          />
        </div>
        <div className="canvas-toolbar-box">
          <FieldBuilder
            type="color"
            name="background"
            onChange={({ background }) => setBackgroundColor(background)}
            className="custom-toolbar-color"
            value={backgroundColor}
            label="Color Background"
            disabled={isAlphaBackground}
          />
          <FieldBuilder
            type="checkbox"
            label="Alpha Background"
            value={isAlphaBackground}
            onChange={() => setAlphaBackground(!isAlphaBackground)}
            name="alphaBackground"
            floatClassName="canvas-toolbar-box-checkbox"
          />
        </div>
        <div className="canvas-toolbar-zoom">
          {eraserZoom && eraserZoom.map((item) => (
            <div className="canvas-toolbar-undo-redo-action">
              <SVGInline
                svg={item.icon}
                component="button"
                onClick={() => onZoom(item.action)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  useEffect(() => {
    if (isRemoveImageBackground && canvasRef && circleCanvasRef) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      fillImageCanvas(context);
    } else {
      const { _menuElement: menuElement } = refEditor.current.imageEditorInst.ui;
      const uiBgButton = document.createElement('li');

      uiBgButton.setAttribute('tooltip-content', 'Remove background');
      uiBgButton.className = 'tui-image-editor-item normal eraser-editor';
      uiBgButton.innerHTML = eraserIcon;
      uiBgButton.width = '24px';

      uiBgButton.addEventListener('click', () => {
        setRemoveImageBackground(true);
      });

      menuElement.appendChild(uiBgButton);
    }
  }, [isRemoveImageBackground]);

  return (
    <div className="image-editor-content">
      <Box>
        <div className="canvas-container">
          {isRemoveImageBackground ? (
            eraserBox()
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
          saveBgImage={handleSaveImage}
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
