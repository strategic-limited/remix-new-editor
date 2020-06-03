import React, { } from 'react';
import { observer } from 'mobx-react';

import { Box } from '@material-ui/core';

import ImageCropper from '../common/ImageCropper';
import { RECOMMENDED_RESOLUTION } from '../../lib/constants/settings/image';

const ImageCropperModal = observer(({ handleClose, options }) => (
  <div className="image-cropper-modal">
    <Box>
      <ImageCropper
        imageData={options.imageMeta}
        resolution={RECOMMENDED_RESOLUTION}
        onImageCropped={(value) => options.onImageCropped(value.source)}
        handleClose={handleClose}
      />
    </Box>
  </div>
));

export default ImageCropperModal;
