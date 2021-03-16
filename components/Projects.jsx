import React, { useCallback, useEffect } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import { initialState as listInitialState, reducer as listReducer } from '../lib/utils/reducers/listReducer';

import { ACTION_TYPES } from '../lib/constants/reducers/listReducer';
import { ADD_FOLDER_MODAL } from '../lib/constants/modals';
import { showSuccess, showConfirmation } from '../lib/services/alertService';

import useUserStore from './hooks/useUserStore';
import useModalStore from './hooks/useModalStore';
import useProjectStore from './hooks/useProjectStore';

import ProjectsPreview from './common/libraryElements/ProjectsPreview';
import List from './common/gallery/List';
import Folders from './common/Folders';
import Folder from './common/libraryElements/Folder';

const Projects = observer(() => {
  const { hasPermissions } = useUserStore();
  const { openModal } = useModalStore();
  const { deleteFolder } = useProjectStore();

  const [list, dispatchList] = React.useReducer(listReducer, listInitialState);
  const [foldersList, dispatchFoldersList] = React.useReducer(listReducer, listInitialState);

  useEffect(() => {
    dispatchList({
      type: ACTION_TYPES.SET_INITIAL,
      value: { path: '/api/makes', content: ProjectsPreview, perPage: 20 },
    });
  }, []);

  useEffect(() => {
    updateFolders();
  }, []);

  const selectFolder = useCallback((item) => {
    dispatchFoldersList({
      type: ACTION_TYPES.SET_ACTIVE_ITEM,
      value: item || null,
    });
    dispatchList({
      type: ACTION_TYPES.UPDATE_FILTER,
      value: { key: 'folder', v: item && item.title },
    });
  }, [list.filter]);

  const onEditFolder = (item) => {
    openModal(ADD_FOLDER_MODAL, { item, isFolderCreated: onFolderCreated });
  };

  const onDeleteFolder = async (item) => {
    const response = await showConfirmation(
      'Are you sure you want to delete the folder? All projects herein will be deleted as well.',
      `Delete "${item.title}" folder`,
    );

    if (response) {
      deleteFolder(item._id);
      updateFolders();
      showSuccess(`Folder "${item.title}" is successfully deleted!`);
    }
  };

  const updateFolders = () => {
    dispatchFoldersList({
      type: ACTION_TYPES.SET_INITIAL,
      value: {
        path: '/api/users/me/folders',
        content: (props) => (
          <Folder
            onClick={(item) => {
              selectFolder(item);
            }}
            onDelete={(item) => {
              onDeleteFolder(item);
            }}
            onEdit={(item) => {
              onEditFolder(item);
            }}
            {...props}
          />
        ),
        perPage: 25,
      },
    });
  };

  const onFolderCreated = (isCreated) => {
    if (isCreated) {
      updateFolders();
    }
  };

  return (
    <div className={classnames('projects', { 'dark-theme': hasPermissions })}>
      <Folders
        list={foldersList}
        dispatchList={dispatchFoldersList}
        select={selectFolder}
        className="categories"
        isFolderCreated={onFolderCreated}
      />
      <div className="list">
        <List
          list={list}
          dispatchList={dispatchList}
          className="library__body"
          contentClassName="library__items"
        />
      </div>
      <div className="library__gradient" />
    </div>
  );
});

export default Projects;
