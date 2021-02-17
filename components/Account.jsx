import React from 'react';

const Account = () => {
  const text = '';
  console.log(text);

  return (
    <div className="user-panel">
      <div className="panel-first-level">
        <div id="settings-avatar" className="panel-avatar">
          <div className="ui-circle-frame custom-avatar" />
          <div className="text-center avatar-hint">
            <span className="span-avatar-hint">The recommended image is 300 by 300 pixels</span>
            <label htmlFor="upload-file" className="upload-button custom-upload">
              Upload image
            </label>
            <input id="upload-file" type="file" />
          </div>
        </div>
      </div>
      <div id="settings-panel" className="panel-second-level">
        <div className="info-panel">
          <span className="custom-username">Hi username</span>
        </div>
        <div className="user-data-panel">
          <div className="user-field">
            <span className="field-label custom-label-input">Username</span>
            <span className="custom-input" />
          </div>
          <div className="user-field">
            <span className="field-label custom-label-input">Email</span>
            <span className="custom-input" />
          </div>
          <div className="user-field">
            <span className="field-label custom-label-input">Password</span>
            <input type="password" readOnly className="password-label custom-input" onClick={() => {}} />
            <a href="#" className="set-show-password input-link">Change password</a>
          </div>
          <div className="user-field">
            <span className="field-label custom-label-input">API Key</span>
            <input type="text" readOnly className="api-key-label custom-input" onClick={() => {}} />
            <a href="#" className="issue-api-key input-link">Issue new</a>
          </div>
          <div className="user-field">
            <span className="field-label custom-label-input">External API Key</span>
            <input type="text" readOnly className="external-key-label custom-input" onClick={() => {}} />
            <a href="#" className="external-api-key input-link">Issue new</a>
          </div>
        </div>
        <div className="user-buttons-box">
          <button className="user-save-button">Save</button>
        </div>
      </div>
    </div>
  );
};

export default Account;
