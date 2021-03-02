import React, { useState, useEffect, useMemo } from 'react';
import PropTypes from '../../../lib/PropTypes';

const AccountPasswordField = ({ newPasswordValue }) => {
  const passwordDummy = '*'.repeat(16);

  const [password, setPassword] = useState(passwordDummy);
  const [repeatPassword, setRepeatPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [isRepeatPassword, openRepeatPassword] = useState(false);
  const [isPasswordConfirmed, setPasswordConfirmed] = useState(false);

  useEffect(() => {
    if (repeatPassword && password) {
      setPasswordConfirmed(repeatPassword === password);
    }
  }, [password, repeatPassword]);

  const getLinkLabel = useMemo(() => (
    isRepeatPassword ? 'Cancel' : 'Change password'
  ), [isRepeatPassword]);

  const onClickLink = () => {
    if (isPasswordConfirmed) {
      newPasswordValue(password);
      openRepeatPassword(false);
      setPasswordConfirmed(false);
    } else {
      openRepeatPassword(!isRepeatPassword);
      setPassword('');
      setRepeatPassword('');
    }
  };

  const onChangePassword = ({ target }) => {
    const { value } = target;
    if (value || value === '') {
      setPassword(value);
    }
  };

  const onChangeRepeatPassword = ({ target }) => {
    const { value } = target;
    if (value || value === '') {
      setRepeatPassword(value);
    }
  };

  const onChangeCurrentPassword = ({ target }) => {
    const { value } = target;
    if (value || value === '') {
      setCurrentPassword(value);
    }
  };

  const onResetPasswordField = () => {
    if (!openRepeatPassword) {
      setPassword('');
      setRepeatPassword('');
      setCurrentPassword('');
      openRepeatPassword(password.length === 0);
    }
  };

  return (
    <>
      <div className="user-panel__data-field">
        <span className="user-panel__data-field-label">
          Password
        </span>
        <input
          type="password"
          value={password}
          onChange={onChangePassword}
          onFocus={onResetPasswordField}
          className="user-panel__data-field-input"
        />
        <button
          className="user-panel__data-field-link"
          onClick={onClickLink}
        >
          {isPasswordConfirmed ? 'Confirm' : getLinkLabel}
        </button>
      </div>
      {isRepeatPassword && (
        <div className="user-panel__data-field">
          <span className="user-panel__data-field-label">
            Repeat password
          </span>
          <input
            type="password"
            value={repeatPassword}
            onChange={onChangeRepeatPassword}
            className="user-panel__data-field-input"
          />
        </div>
      )}
      {isRepeatPassword && (
        <div className="user-panel__data-field">
          <span className="user-panel__data-field-label">
            Current password
          </span>
          <input
            type="password"
            value={currentPassword}
            onChange={onChangeCurrentPassword}
            className="user-panel__data-field-input"
          />
        </div>
      )}
    </>
  );
};

AccountPasswordField.propTypes = {
  newPasswordValue: PropTypes.func.isRequired,
};

export default AccountPasswordField;
