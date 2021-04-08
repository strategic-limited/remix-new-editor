import React, { useState, useEffect } from 'react';
import PropTypes from '../../../lib/PropTypes';
import FormSelect from '../../form/FormSelect';
import useUserStore from '../../hooks/useUserStore';

const reasons = [
  { value: 'Select a reason..' },
  { value: 'Difficulty of use' },
  { value: 'Too expensive' },
  { value: 'Never used it' },
  { value: 'Missing functionality' },
  { value: 'Using other product' },
  { value: 'Need more assistance' },
  { value: 'Something else' },
];

const CancellationModal = ({ handleClose, options }) => {
  // const { id } = options;

  // const userStore = useUserStore();

  const [reason, setReason] = useState(reasons[0].value);
  const [feedback, setFeedback] = useState('');
  const [isButtonDisabled, setDisabled] = useState(false);

  useEffect(() => {
    setDisabled(reason === reasons[0].value);
    if (reason === reasons[reasons.length - 1].value) {
      setDisabled(feedback === '');
    }
  }, [reason, feedback]);

  const onSendCancelRequest = async () => {
    // try {
    //
    // } catch (e) {
    //
    // }
  };

  return (
    <div className="cancellation-modal-content">
      <h4>Submit a Cancellation Request</h4>
      <div className="cancellation-modal-content__description">
        <span>When your account is cancelled, the following will happen...</span>
        <ul>
          <li>
            Access to all templates, courses, and feature
            attached with this product will be removed.
          </li>
        </ul>
        <span>
          Please note that your account is not officially
          cancelled until you receive a cancellation email from us.
        </span>
      </div>
      <div className="cancellation-modal-content__reasons">
        <FormSelect
          label="Please select a reason for cancelling..."
          className="cancellation-modal-content__reasons-select"
          labelClassName="cancellation-modal-content__reasons-label"
          value={reason}
          onChange={(value) => setReason(value)}
          items={reasons.map((item) => {
            item.label = item.value;
            return item;
          })}
        />
        <div className="cancellation-modal-content__reasons-text">
          <span>Please provide some additional feedback regard your decision...</span>
          <textarea onChange={({ target }) => setFeedback(target.value)} />
        </div>
        <div className="cancellation-modal-content__buttons">
          <button onClick={() => handleClose()}>Nevermind, I don’t want to cancel</button>
          <button
            disabled={isButtonDisabled}
            onClick={onSendCancelRequest}
          >
            Submit Cancellation Request
          </button>
        </div>
      </div>
    </div>
  );
};

CancellationModal.propTypes = {
  options: PropTypes.shape({
    id: PropTypes.number.isRequired,
  }).isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default CancellationModal;
