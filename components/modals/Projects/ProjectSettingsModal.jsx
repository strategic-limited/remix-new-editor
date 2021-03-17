import React, { Fragment, memo, useReducer, useEffect } from 'react';
import SVGInline from 'react-svg-inline';
import PropTypes from '../../../lib/PropTypes';

import useProjectStore from '../../hooks/useProjectStore';

import { initialState as listInitialState, reducer as listReducer } from '../../../lib/utils/reducers/listReducer';
import { ACTION_TYPES } from '../../../lib/constants/reducers/listReducer';
import { showConfirmation, showError, showSuccess } from '../../../lib/services/alertService';

import projectSettingsIcon from '../../../public/static/svgImages/projects/project-settings-modal-icon.svg';
import deleteProjectIcon from '../../../public/static/svgImages/projects/delete-project-icon.svg';

const ProjectSettingsModal = memo(({ handleClose, options }) => {
  const { item } = options;

  const { deleteProject, setProjectFolder } = useProjectStore();

  const [foldersList, dispatchFoldersList] = useReducer(listReducer, listInitialState);

  useEffect(() => {
    dispatchFoldersList({
      type: ACTION_TYPES.SET_INITIAL,
      value: {
        path: '/api/users/me/folders',
        perPage: 25,
      },
    });
  }, []);

  const onSelectFolder = async ({ target }) => {
    const { value } = target;
    try {
      await setProjectFolder(item._id, value);
      showSuccess('Folder is successfully set!');
    } catch (e) {
      showError(e.message);
    }
  };

  const onDeleteProject = async () => {
    try {
      const response = await showConfirmation('Are you sure you want to delete the project?');
      if (response) {
        await deleteProject(item._id);
        showSuccess('Project is successfully deleted!');
        handleClose();
      }
    } catch (e) {
      showError(e.message);
    }
  };

  return (
    <Fragment>
      <div className="project-settings-modal__content">
        <div className="project-settings-modal__content-icon">
          <SVGInline
            className="project-settings-modal-icon"
            svg={projectSettingsIcon}
          />
        </div>
        <div className="project-settings-modal__content-data">
          <span>Add To Folder</span>
          <select onChange={onSelectFolder}>
            <option value="IDASDASD">Test</option>
            <option value="flzosid">Hi</option>
            {foldersList.items && foldersList.items.map((folder) => (
              <option key={folder._id} value={folder._id}>{folder.title}</option>
            ))}
          </select>
          <div className="project-settings-modal__content-data__buttons-box">
            <button onClick={onDeleteProject}>
              <SVGInline svg={deleteProjectIcon} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </Fragment>
  );
});

ProjectSettingsModal.propTypes = {
  handleClose: PropTypes.func,
  options: PropTypes.shape({
    item: PropTypes.arrayOf(PropTypes.shape({
      _id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    })).isRequired,
  }),
};

export default ProjectSettingsModal;
