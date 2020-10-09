import React, { useEffect, useMemo, useState } from 'react';
import classnames from 'classnames';
import { observer } from 'mobx-react';
import InfiniteScroll from 'react-infinite-scroller';

import PropTypes from '../../../lib/PropTypes';
import ListPropType from '../../../lib/prop-types/ListPropType';
import { perPage } from '../../../lib/constants/library';

// import Content from '../../common/list/Content';
import ImageElement from '../../common/libraryElements/ImageElement';
import { showError } from '../../../lib/services/alertService';
import { LibrarySpinner } from '../Loader';

function moviePropsAreEqual(prevMovie, nextMovie) {
  return prevMovie.items.length === nextMovie.items.length;
}

const List = React.memo((props) => {
  const {
    className,
    get,
    list,
  } = props;

  const Content = React.useMemo(() => list.content, [list.content]);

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
        <Content item={item} />
      ) : (<div />)))}
    </InfiniteScroll>
  );
});

List.propTypes = {
  className: PropTypes.string,
  get: PropTypes.func.isRequired,
  list: ListPropType,
};

export default List;
