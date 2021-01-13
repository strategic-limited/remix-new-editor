import React, { useEffect, useCallback } from 'react';
import { observer } from 'mobx-react';

import List from './common/gallery/List';
import {
  initialState as listInitialState,
  reducer as listReducer,
} from '../lib/utils/reducers/listReducer';
import { ACTION_TYPES } from '../lib/constants/reducers/listReducer';
import ProjectPreview from './common/libraryElements/ProjectPreview';
import Category from './common/libraryElements/Category';

const Templates = observer(() => {
  const [list, dispatchList] = React.useReducer(listReducer, listInitialState);
  const [categoriesList, dispatchCategoriesList] = React.useReducer(listReducer, listInitialState);
  useEffect(() => {
    dispatchList({
      type: ACTION_TYPES.SET_INITIAL,
      value: { path: '/api/makes', content: ProjectPreview, perPage: 20 },
    });
  }, []);

  const selectCategory = useCallback((item) => {
    dispatchCategoriesList({
      type: ACTION_TYPES.SET_ACTIVE_ITEM,
      value: item._id,
    });
    dispatchList({
      type: ACTION_TYPES.SET_FILTER,
      value: { categories: item._id },
    });
  });

  useEffect(() => {
    dispatchCategoriesList({
      type: ACTION_TYPES.SET_INITIAL,
      // todo update path
      value: {
        path: '/api/make-categories',
        content: (props) => <Category onClick={(item) => { selectCategory(item); }} {...props} />,
        perPage: 25,
      },
    });
  }, []);

  if (!list.init) {
    return null;
  }

  return (
    <div className="templates">
      {/* todo add Categories */}
      <div className="categories">
        <div className="categories-header"><span className="first-title"> Browse templates</span></div>
        <div className="categories-subheader"><span className="second-title"> All templates</span></div>
        <List
          list={categoriesList}
          dispatchList={dispatchCategoriesList}
          className="categories-list"
          contentClassName="library__items"
        />
      </div>
      <div className="list">
        {/* todo implement logic and styles */}
        <div className="list-settings">
          <div><span> All templates</span></div>
          <div><span>All Ratios</span></div>
        </div>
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

export default Templates;
