import React, { Fragment, useRef, useEffect } from 'react';
import PropTypes from '../../lib/PropTypes';

const ImageRemoveBgModal = ({ handleClose, options }) => {
  const { image } = options;

  const canvasRef = useRef();

  const handleSaveImage = () => {
    options.onSelect();
    handleClose();
  };

  const fillImageCanvas = (ctx) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.drawImage(image, 0, 0);
  };

  useEffect(() => {
    if (canvasRef) {
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');

      fillImageCanvas(context);
    }
  }, []);

  return (
    <Fragment>
      <div>
        <canvas ref={canvasRef} width={600} height={400} />
        <button onClick={handleSaveImage}>Save</button>
      </div>
    </Fragment>
  );
};

ImageRemoveBgModal.propTypes = {
  options: PropTypes.shape({
    image: PropTypes.object.isRequired,
    onSelect: PropTypes.func.isRequired,
  }),
  handleClose: PropTypes.func.isRequired,
};

export default ImageRemoveBgModal;
