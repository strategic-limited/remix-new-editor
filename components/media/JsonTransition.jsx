import React, { useCallback, useState, useMemo } from 'react';
import classnames from 'classnames';
import { observer } from 'mobx-react';

import { JSON_TRANSITION_TABS } from '../../lib/constants/jsonTransition';

import useUIStore from '../hooks/useUIStore';
import useMakeStore from '../hooks/useMakeStore';
// import useProjectStore from '../hooks/useProjectStore';

import Tabs from '../common/json-transition/Tabs';
import CloseButton from '../common/CloseButton';
import { showError } from '../../lib/services/alertService';

const perPage = 12;

const JsonTransition = observer(() => {
  const [items, setItems] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);
  // eslint-disable-next-line no-unused-vars
  const [isLoading, setIsLoading] = useState(false);

  const { getJsonTransitions } = useMakeStore();
  // const { addData } = useProjectStore();

  const {
    toggleRightBlock,
    isTimelineOpen,
    secondaryWindowType: activeTab,
    setLibraryType: setActiveTab,
  } = useUIStore();

  const filter = useMemo(() => {
    let result;
    Object.keys(JSON_TRANSITION_TABS).forEach(item => {
      if (item === activeTab) {
        result = JSON_TRANSITION_TABS[item].data;
      }
    });
    return result;
  }, [activeTab]);

  const updateActiveTab = useCallback((tab) => {
    if (!isLoading) {
      setActiveTab(tab);
    }
  }, [isLoading, setActiveTab]);

  const resetParams = () => {
    setPage(1);
    setHasMore(true);
    setItems([]);
  };

  const getItems = async (reset = false) => {
    if (reset) {
      resetParams();
    }

    if (hasMore) {
      try {
        const results = await getJsonTransitions({
          query: '',
          page,
          perPage,
          filter,
        });

        setItems([...items, ...results]);
        const hasNextPage = results.length === perPage;
        setHasMore(hasNextPage);

        if (hasNextPage) {
          setPage(page + 1);
        }
      } catch (e) {
        showError(e.message);
      }
    }
  };

  React.useEffect(() => {
    if (page === 1) {
      getItems();
    }
  }, [page]);

  // const uploadNewItems = () => {
  //   if (page !== 1) {
  //     getItems();
  //   }
  // };

  return (
    <div className={classnames('json-transition', { 'big-window': !isTimelineOpen })}>
      <Tabs setActiveTab={updateActiveTab} activeTab={activeTab} />
      <CloseButton onClick={() => toggleRightBlock(false)} />
    </div>
  );
});

export default JsonTransition;
