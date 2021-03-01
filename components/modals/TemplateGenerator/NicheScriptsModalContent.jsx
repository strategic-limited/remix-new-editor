import React, { useEffect } from 'react';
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
            console.log(item);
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

  useEffect(() => {
    if (!list.init) {
      dispatchList({
        type: ACTION_TYPES.SET_LOADING,
        value: true,
      });
    }
  }, [list.init]);

  // TODO: Uncomment after deployed implement overlay list
  // const searchElement = (query) => {
  //   dispatchList({
  //     type: ACTION_TYPES.SET_QUERY,
  //     value: query,
  //   });
  // };

  return (
    <>
      {/* TODO: Uncomment after deployed implement overlay list */}
      {/* <div className="overlays__header"> */}
      {/*  <h4 className="overlays__header-title">Choose your overlay</h4> */}
      {/*  <div className="library__search-box"> */}
      {/*    <SearchInput onSearch={searchElement} /> */}
      {/*  </div> */}
      {/* </div> */}
      <List
        list={list}
        dispatchList={dispatchList}
        className="niche-scripts-list"
      />
    </>
  );
});

export default NicheScriptsModalContent;
