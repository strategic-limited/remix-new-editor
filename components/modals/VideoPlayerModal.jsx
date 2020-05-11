import React from 'react';
import PropTypes from 'prop-types';
import { Card, CardContent, CardHeader, Divider, Icon, IconButton } from '@material-ui/core';

import VideoPlayer from '../media/VideoGallery/VideoPlayer';

const VideoPlayerModal = ({ handleClose, options }) => (
  <Card>
    <CardHeader
      title={options.title}
      action={(
        <IconButton aria-label="close" onClick={handleClose}>
          <Icon className="fa fa-times" />
        </IconButton>
      )}
    />
    <Divider />
    <CardContent>
      <VideoPlayer url={options.url} />
    </CardContent>
  </Card>
);

VideoPlayerModal.propTypes = {
  options: PropTypes.shape({
    url: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }),
  handleClose: PropTypes.func.isRequired,
};

export default VideoPlayerModal;
