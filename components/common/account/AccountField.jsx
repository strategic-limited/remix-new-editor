import React from 'react';
import classnames from 'classnames';

import PropTypes from '../../../lib/PropTypes';

const AccountField = ({ item, hasPermissions }) => (
  <div key={`field-${item.label}`} className="user-panel__data-field">
    <span
      className={classnames('user-panel__data-field-label', { 'label-dark-theme': hasPermissions })}
    >
      {item.label}
    </span>
    <>
      <input
        type="text"
        value={item.input}
        readOnly
        className={classnames('user-panel__data-field-input', { 'input-dark-theme': hasPermissions })}
      />
      <button
        className="user-panel__data-field-link"
        onClick={item.onClick}
      >
        {item.link}
      </button>
    </>
  </div>
);

AccountField.propTypes = {
  item: PropTypes.shape({
    label: PropTypes.string,
    input: PropTypes.string,
    link: PropTypes.string,
    onClick: PropTypes.func,
  }),
  hasPermissions: PropTypes.bool,
};

export default AccountField;
