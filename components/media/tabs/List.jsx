import React, { useEffect, useMemo, useState } from 'react';
import classnames from 'classnames';
import { observer } from 'mobx-react';
import InfiniteScroll from 'react-infinite-scroller';

import PropTypes from '../../../lib/PropTypes';
import ListPropType from '../../../lib/prop-types/ListPropType';
import { ACTION_BUTTONS, perPage } from '../../../lib/constants/library';

// import Content from '../../common/list/Content';
import ImageElement from '../../common/libraryElements/ImageElement';
import { showError } from '../../../lib/services/alertService';
import { LibrarySpinner } from '../Loader';

const List = React.memo((props) => {
  const {
    className,
    get,
    list,
    actions,
  } = props;

  const Content = React.useMemo(() => list.content, [list.content]);

  const renderActions = React.useCallback((item) => {
    if (!actions) {
      return null;
    }
    return Object.keys(actions).map((key) => {
      const Button = ACTION_BUTTONS[key];
      return (
        <Button action={() => {
          actions[key].action(item);
        }}
        />
      );
    });
  }, [actions]);

  return (
    <InfiniteScroll
      // pageStart={1}
      loadMore={get}
      hasMore={list.hasMoreData}
      loader={<LibrarySpinner />}
      useWindow={false}
      className={className}
    >
      {list.items.map((item) => (Content ? (
        <Content item={item} renderedActions={renderActions(item)} />
      ) : (<div />)))}
    </InfiniteScroll>
  );
});

List.propTypes = {
  className: PropTypes.string,
  get: PropTypes.func.isRequired,
  list: ListPropType,
  actions: PropTypes.shape({}),
};

export default List;
