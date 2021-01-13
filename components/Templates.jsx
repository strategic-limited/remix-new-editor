import React, { useEffect } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import useUIStore from './hooks/useUIStore';

import List from './common/gallery/List';
import {
  initialState as listInitialState,
  reducer as listReducer,
} from '../lib/utils/reducers/listReducer';
import { ACTION_TYPES } from '../lib/constants/reducers/listReducer';
import TemplatesPreview from './common/libraryElements/TemplatesPreview';

const Templates = observer(() => {
  const { isDarkTheme } = useUIStore();

  const [list, dispatchList] = React.useReducer(listReducer, listInitialState);
  useEffect(() => {
    dispatchList({
      type: ACTION_TYPES.SET_INITIAL,
      value: { path: '/api/makes/templates', content: TemplatesPreview, perPage: 20 },
    });
  }, []);

  if (!list.init) {
    return null;
  }

  return (
    <div className={classnames('templates', { 'dark-theme': isDarkTheme })}>
      {/* todo add Categories */}
      <div className="categories" />
      <div className="list">
        {/* todo implement logic and styles */}
        <div className="list-settings">
          <div className="list-settings__block">
            <span className="list-settings-item">All templates</span>
            <span className="list-settings-item">Health and Fitness</span>
          </div>
          <div className="list-settings__block">
            <span className="list-settings-item">All Ratios</span>
          </div>
        </div>
        <List
          list={list}
          dispatchList={dispatchList}
          className="library__body"
        />
      </div>
      <div className="library__gradient" />
    </div>
  );
});

export default Templates;
