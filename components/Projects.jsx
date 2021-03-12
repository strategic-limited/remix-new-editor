import React, { useCallback, useEffect } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import { initialState as listInitialState, reducer as listReducer } from '../lib/utils/reducers/listReducer';
import { ACTION_TYPES } from '../lib/constants/reducers/listReducer';
import useUserStore from './hooks/useUserStore';

import ProjectsPreview from './common/libraryElements/ProjectsPreview';
import List from './common/gallery/List';
import Folders from './common/Folders';
import Folder from './common/libraryElements/Folder';

const Projects = observer(() => {
  const { hasPermissions } = useUserStore();

  const [list, dispatchList] = React.useReducer(listReducer, listInitialState);
  const [foldersList, dispatchFoldersList] = React.useReducer(listReducer, listInitialState);

  useEffect(() => {
    dispatchList({
      type: ACTION_TYPES.SET_INITIAL,
      value: { path: '/api/makes', content: ProjectsPreview, perPage: 20 },
    });
  }, []);

  const selectFolder = useCallback((item) => {
    dispatchFoldersList({
      type: ACTION_TYPES.SET_ACTIVE_ITEM,
      value: item || null,
    });
    dispatchList({
      type: ACTION_TYPES.UPDATE_FILTER,
      value: { key: 'folders', v: item && item._id },
    });
  }, [list.filter]);

  useEffect(() => {
    dispatchFoldersList({
      type: ACTION_TYPES.SET_INITIAL,
      value: {
        path: '/api/users/me/folders',
        content: (props) => (
          <Folder
            onClick={(item) => {
              selectFolder(item);
            }}
            {...props}
          />
        ),
        perPage: 25,
      },
    });
  }, []);

  return (
    <div className={classnames('projects', { 'dark-theme': hasPermissions })}>
      <Folders
        list={foldersList}
        dispatchList={dispatchFoldersList}
        select={selectFolder}
        className="categories"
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
