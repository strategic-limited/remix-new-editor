import React from 'react';
import SVGInline from 'react-svg-inline';
import useUserStore from './hooks/useUserStore';
import uploadAvatarIcon from '../public/static/svgImages/common/upload-avatar-icon.svg';
import useProjectStore from './hooks/useProjectStore';

const Account = () => {
  const userStore = useUserStore();
  const projectStore = useProjectStore();

  const { firstName, photo } = userStore;
  const { accountDataArray } = projectStore;

  return (
    <div className="user-panel">
      <div className="user-panel__first-level">
        <div className="user-panel__avatar">
          {photo ? (
            <img src={photo} className="user-panel__avatar-custom" alt="user-avatar" />
          ) : (
            <label htmlFor="upload-file" className="user-panel__avatar-custom">
              <SVGInline
                className="user-panel__avatar-icon"
                svg={uploadAvatarIcon}
              />
            </label>
          )}
          <div className="text-center user-panel__avatar-hint">
            <span className="user-panel__avatar-span-hint">The recommended image is 300 by 300 pixels</span>
            <label htmlFor="upload-file" className="user-panel__avatar-upload">
              Upload image
            </label>
            <input id="upload-file" type="file" />
          </div>
        </div>
      </div>
      <div className="user-panel__second-level">
        <div className="info-panel">
          <span className="custom-username">{`Hi ${firstName}`}</span>
        </div>
        <div className="user-panel__data">
          {accountDataArray && accountDataArray.map((item) => (
            <div className="user-panel__data-field">
              <span className="user-panel__data-field-label">{item.label}</span>
              {item.isInput ? (
                <>
                  {!item.isPassword && (
                    <input
                      type="text"
                      value={item.input}
                      readOnly
                      className="user-panel__data-field-input"
                      onClick={() => {}}
                    />
                  )}
                  <a href="#" className="user-panel__data-field-link">{item.link}</a>
                </>
              ) : (
                <span className="user-panel__data-field-input">{item.input}</span>
              )}
            </div>
          ))}
        </div>
        <div className="user-buttons-box">
          <button className="user-save-button">Save</button>
        </div>
      </div>
    </div>
  );
};

export default Account;
