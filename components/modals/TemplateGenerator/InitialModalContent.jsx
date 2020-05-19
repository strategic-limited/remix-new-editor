import React from 'react';
import PropTypes from 'prop-types';

export default function InitialModalContent({ accept, decline }) {
  // TODO: fix styles
  const styles = {
    container: {
      padding: '50px',
    },
    message: {
      textAlign: 'center',
      marginBottom: '20px',
    },
    buttons: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'stretch',
    },
  };

  return (
    <div className="tg-initial-container" style={styles.container}>
      <div className="tg-initial-message" style={styles.message}>
        Do you want to use the template Generator?
      </div>
      <div className="tg-initial-buttons" style={styles.buttons}>
        <button
          className="use-tg__button"
          onClick={accept}
        >
          Yes
        </button>
        <button
          className="no-tg__button"
          onClick={decline}
        >
          No, thanks
        </button>
      </div>
    </div>
  );
}

InitialModalContent.propTypes = {
  accept: PropTypes.func.isRequired,
  decline: PropTypes.func.isRequired,
};
