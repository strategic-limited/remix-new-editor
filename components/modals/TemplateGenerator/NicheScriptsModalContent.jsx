import React, { useState, useEffect } from 'react';
import { observer } from 'mobx-react';
import {
  initialState as listInitialState,
  reducer as listReducer,
} from '../../../lib/utils/reducers/listReducer';
import { ACTION_TYPES } from '../../../lib/constants/reducers/listReducer';
import { TEMPLATES_SEGMENTS } from '../../../lib/constants/templateSegments';
import List from '../../common/gallery/List';
import NicheScript from './NicheScript';

// todo update it, Pagination does not work here.

const NicheScriptsModalContent = observer(() => {
  const [list, dispatchList] = React.useReducer(listReducer, listInitialState);
  // todo add search
  useEffect(() => dispatchList({
    type: ACTION_TYPES.SET_INITIAL,
    value: {
      path: '/api/makes/revolution',
      params: { segment: TEMPLATES_SEGMENTS.NICHE_SCRIPTS },
      // todo update preview
      content: (props) => (
        <NicheScript
          onClick={(item) => {
            alert('select');
          }}
          {...props}
        />
      ),
      perPage: 15,
      filter: {
        archived: { $in: [null, false] },
      },
      orderBy: {
        createdAt: -1,
      },
    },
  }), []);


  // todo if !list.init show loading
  // todo add search

  return (
    <>
      {/* <p className="template-generator-offer__text">Select a niche script</p> */}
      {/* <input */}
      {/*  className="generator-search" */}
      {/*  type="text" */}
      {/*  value={query} */}
      {/*  onChange={e => setQuery(e.target.value)} */}
      {/*  onKeyDown={() => getScripts(true)} */}
      {/*  placeholder="Search through your content..." */}
      {/* /> */}
      <List
        list={list}
        dispatchList={dispatchList}
        className="niche-scripts-list"
      />
    </>
  );
});

export default NicheScriptsModalContent;
