import React, { } from 'react';
import { observer } from 'mobx-react';

import { Box } from '@material-ui/core';

import ImageCropper from '../common/ImageCropper';

const ImageCropperModal = observer(({ handleClose, options }) => (
  <div className="image-cropper-modal">
    <Box>
      <ImageCropper
        imageData={options.imageMeta}
        resolution={options.recommendedResolution}
        onImageCropped={(value) => options.onImageCropped(value.source)}
        handleClose={handleClose}
      />
    </Box>
  </div>
));

export default ImageCropperModal;
