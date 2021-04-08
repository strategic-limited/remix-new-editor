import React from 'react';
import PropTypes from '../../../lib/PropTypes';

const DetailsModal = ({ options }) => {
  const { details } = options;

  console.log(details);
  return (
    <div className="cancellation-modal-content">
      Hello world!
    </div>
  );
};

DetailsModal.propTypes = {
  options: PropTypes.shape({
    details: PropTypes.shape({}).isRequired,
  }).isRequired,
};

export default DetailsModal;
