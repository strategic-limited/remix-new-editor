import React, { useCallback, useState } from 'react';
import classnames from 'classnames';
import { observer } from 'mobx-react';

import useUIStore from '../hooks/useUIStore';
import useMakeStore from '../hooks/useMakeStore';
import useProjectStore from '../hooks/useProjectStore';

import Tabs from '../common/json-transition/Tabs';
import CloseButton from '../common/CloseButton';
import { showError } from '../../lib/services/alertService';

const JsonTransition = observer(() => {
  const [items, setItems] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const { getJsonTransitions } = useMakeStore();
  const { addData } = useProjectStore();

  const {
    toggleRightBlock,
    isTimelineOpen,
    secondaryWindowType: activeTab,
    setLibraryType: setActiveTab,
  } = useUIStore();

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
        const results = await getTemplatesCTA({
          query: '',
          page,
          perPage,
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

  const uploadNewItems = () => {
    if (page !== 1) {
      getItems();
    }
  };

  return (
    <div className={classnames('json-transition', { 'big-window': !isTimelineOpen })}>
      <Tabs setActiveTab={updateActiveTab} activeTab={activeTab} />
      <CloseButton onClick={() => toggleRightBlock(false)} />
    </div>
  );
});

export default JsonTransition;
