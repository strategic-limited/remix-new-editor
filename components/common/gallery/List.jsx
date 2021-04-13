import React, { useEffect, useMemo } from 'react';
import { observer } from 'mobx-react';


import Content from '../list/Content';

import useBaseStore from '../../hooks/useBaseStore';

import { showError } from '../../../lib/services/alertService';

import PropTypes from '../../../lib/PropTypes';
import ListPropType from '../../../lib/prop-types/ListPropType';

import { ACTION_TYPES } from '../../../lib/constants/reducers/listReducer';


const List = observer((
  {
    list,
    dispatchList,
    className,
    contentClassName,
    withoutParent,
    perPage,
  }) => {
  const { getList } = useBaseStore();

  const getItems = async () => {
    if ((list.hasMoreData && !list.isLoading) || (list.isLoading && list.page === 1)) {
      dispatchList({ type: ACTION_TYPES.SET_LOADING, value: true });
      let results;
      try {
        if (list.provider) {
          results = await list.provider.getList({ ...list.provider, ...list });
        } else {
          results = await getList({
            ...list,
          });
        }
        dispatchList({ type: ACTION_TYPES.ADD_ITEMS, value: results });
      } catch (e) {
        showError(e.message);
        dispatchList({ type: ACTION_TYPES.SET_HAS_MORE, value: false });
      } finally {
        dispatchList({ type: ACTION_TYPES.SET_LOADING, value: false });
      }
    }
  };

  useEffect(() => {
    if (list.init) {
      getItems();
    }
  }, [list.init, list.filter]);

  const itemElement = useMemo(() => (props) => <list.content {...props} />,
    [list.content]);

  const content = useMemo(() => (
    <Content
      items={list.items}
      element={itemElement}
      uploadNewItems={getItems}
      isLoading={list.isLoading}
      hasMore={list.hasMoreData}
      className={contentClassName}
      activeItem={list.activeItem}
      withoutParent={withoutParent}
      query={list.query}
      perPage={perPage}
    />
  ), [list, perPage]);

  return (
    withoutParent ? content : (
      <div className={className}>
        {content}
      </div>
    )
  );
});

List.propTypes = {
  dispatchList: PropTypes.func.isRequired,
  className: PropTypes.string,
  contentClassName: PropTypes.string,
  list: ListPropType,
  withoutParent: PropTypes.bool,
  perPage: PropTypes.number,
};

List.defaultProps = {
  withoutParent: false,
  perPage: false,
};

export default List;
