import React from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../lib/PropTypes';

import useProjectStore from '../../hooks/useProjectStore';

import SnackBar from './SnackBar';

const Warning = observer(({ message, autoHideDuration, autoClose, handleClose, hideCross }) => {
  const { showWarning } = useProjectStore();
  const toShowWarning = () => showWarning();

  return (
    <SnackBar
      message={message}
      handleClose={handleClose || toShowWarning}
      contentClassName="warning-snackbar-content"
      className="warning-snackbar"
      autoClose={autoClose}
      autoHideDuration={autoHideDuration}
      hideCross={hideCross}
    />
  );
});

Warning.propTypes = {
  message: PropTypes.string,
  autoHideDuration: PropTypes.number,
  autoClose: PropTypes.bool,
  handleClose: PropTypes.func,
  hideCross: PropTypes.bool,
};

export default Warning;
