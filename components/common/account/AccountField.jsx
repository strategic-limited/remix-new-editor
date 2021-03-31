import React, { memo } from 'react';
import PropTypes from '../../../lib/PropTypes';

const AccountField = memo(({ item }) => (
  <div key={`field-${item.label}`} className="user-panel__data-field">
    <span className="user-panel__data-field-label">
      {item.label}
    </span>
    <>
      <input
        type="text"
        value={item.input}
        readOnly
        className="user-panel__data-field-input"
      />
      <button
        className="user-panel__data-field-link"
        onClick={item?.onClick}
      >
        {item?.link}
      </button>
    </>
  </div>
));

AccountField.propTypes = {
  item: PropTypes.shape({
    label: PropTypes.string.isRequired,
    input: PropTypes.string.isRequired,
    link: PropTypes.string,
    onClick: PropTypes.func,
  }).isRequired,
};

export default AccountField;
