import React, { useEffect, useRef, useState } from 'react';
import { observer } from 'mobx-react';
import ImageEditor from 'react-avatar-editor';

import { Box, Button } from '@material-ui/core';
import PropTypes from '../../lib/PropTypes';
import { showError } from '../../lib/services/alertService';
import MediaTypeDetector from '../../lib/utils/mediaTypeDetector';
import InfiniteLoading from './InfiniteLoading';
import useMediaStore from '../hooks/useMediaStore';

const ImageCropper = observer(({
  resolution,
  className,
  imageData,
  onImageCropped,
  handleClose,
}) => {
  const refEditor = useRef();
  const [isLoading, setLoading] = useState(false);
  const [editor, setEditor] = useState();
  const { uploadMedia } = useMediaStore();
  const { width, height } = React.useMemo(() => resolution, [resolution]);

  const onLoadSuccess = async () => {
    try {
      setLoading(true);
      await uploadFile(editor.getImage().toDataURL('image/png'));
    } catch (err) {
      return showError(err.message || 'This image can\'t be uploaded.');
    } finally {
      setLoading(false);
    }
  };

  const uploadFile = async (imageMeta) => {
    try {
      if (imageMeta) {
        const newUrl = (await uploadMedia({ data: imageMeta, isCrop: true })).url;
        const metadata = await new MediaTypeDetector()
          .getMetadata(newUrl);
        if (!metadata.contentType.includes('image')) {
          return showError('Image not found');
        }
        onImageCropped(metadata);
      }
    } catch (err) {
      return showError(err.message || 'This image format is not supported.');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    setEditor(refEditor.current);
  }, []);

  return (
    <div className="image-crop-content">
      <Box>
        <div className="canvas-container">
          { isLoading ? <InfiniteLoading className="image-crop-content" />
            : (
              <ImageEditor
                className={className}
                ref={refEditor}
                crossOrigin="anonymous"
                image={imageData.source}
                width={width}
                height={height}
                border={0}
              />
            ) }
        </div>
        <Box>
          <Button
            variant="outlined"
            color="default"
            className="done-button"
            onClick={handleClose}
          >
          Cancel
          </Button>
          <Button
            variant="outlined"
            color="default"
            className="done-button"
            onClick={onLoadSuccess}
          >
          Ok
          </Button>
        </Box>
      </Box>
    </div>
  );
});

ImageCropper.propTypes = {
  className: PropTypes.string,
  imageData: PropTypes.shape({
    source: PropTypes.string.isRequired,
    width: PropTypes.number,
    height: PropTypes.number,
  }).isRequired,
  resolution: PropTypes.shape({
    width: PropTypes.number,
    height: PropTypes.number,
  }).isRequired,
  onImageCropped: PropTypes.func.isRequired,
};

export default ImageCropper;
