import React, { useState, useEffect, useReducer, useMemo } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';
import moment from 'moment';

import List from './common/gallery/List';
import SearchInput from './form/SearchInput';

import useUserStore from './hooks/useUserStore';
import useModalStore from './hooks/useModalStore';
import useSearchStore from './hooks/useSearchStore';

import { ACTION_TYPES } from '../lib/constants/reducers/listReducer';
import { CANCELLATION_MODAL, DETAILS_MODAL } from '../lib/constants/modals';

import {
  initialState as listInitialState,
  reducer as listReducer,
} from '../lib/utils/reducers/listReducer';

import backChevronIcon from '../public/static/svgImages/billing/back-chevron.svg';
import nextChevronIcon from '../public/static/svgImages/billing/next-chevron.svg';

const Billing = observer(() => {
  const { hasPermissions } = useUserStore();
  const { openModal } = useModalStore();

  const [subsList, dispatchSubs] = useReducer(listReducer, listInitialState);
  const [paymentsList, dispatchPayments] = useReducer(listReducer, listInitialState);

  const { q, reset: resetSearch, setQ } = useSearchStore();

  const [planPage, setPlanPage] = useState(1);
  const [subscriptions, setSubscriptions] = useState([]);

  const allowedNextStep = useMemo(() => planPage !== subsList.items?.length, [planPage]);
  const allowedPrevStep = useMemo(() => planPage > 1, [planPage]);

  useEffect(() => {
    fetchActiveSubscriptions();
    fetchPayments();
    resetSearch();
  }, []);

  useEffect(() => dispatchPayments({
    type: ACTION_TYPES.SET_QUERY,
    value: q,
  }), [q]);

  const fetchActiveSubscriptions = () => dispatchSubs({
    type: ACTION_TYPES.SET_INITIAL,
    value: {
      path: '/api/users/me/active-subscriptions',
      content: ({ item }) => activeSubscription(item),
      perPage: 20,
      orderBy: { createdAt: -1 },
    },
  });

  const fetchPayments = () => dispatchPayments({
    type: ACTION_TYPES.SET_INITIAL,
    value: {
      path: '/api/payments/me',
      content: ({ item }) => billingTable(item),
      perPage: 20,
      orderBy: { createdAt: -1 },
    },
  });

  const onCancelPlan = (id) => {
    openModal(CANCELLATION_MODAL, { id, onUpdatePlans });
  };

  const onUpdatePlans = (id) => {
    setSubscriptions(subscriptions.filter((sub) => sub._id !== id));
  };

  const onGetDetails = (details) => {
    openModal(DETAILS_MODAL, { details });
  };

  const billingTable = (item) => (
    <tr key={item._id}>
      <td>{moment(item.createdAt).format('MMMM Do YYYY, h:mm:ss a')}</td>
      <td>{item.productName}</td>
      <td>{`${item.amount}$`}</td>
      <td>{item.paymentPlatform}</td>
      <td>{item.status ? 'Active' : 'Not active'}</td>
      <td>
        <button onClick={() => onGetDetails(item)}>Details</button>
      </td>
    </tr>
  );

  const activeSubscription = (subscription) => (
    <>
      <div className="billing-plan-box__header">
        <span>Plan</span>
        <button onClick={() => onCancelPlan(subscription._id)}>
          Cancel
        </button>
      </div>
      <div className="billing-plan-box__data">
        <div className="billing-plan-box__data-field">
          <span>Subscription</span>
          <p>{subscription.name}</p>
        </div>
        <div className="billing-plan-box__data-field">
          <span>Next Billing Date</span>
          <p>{moment(subscription.createdAt).format('MMMM Do YYYY, h:mm:ss a')}</p>
        </div>
        <div className="billing-plan-box__data-field">
          <span>Amount</span>
          <p>{`$${subscription.amount}`}</p>
          <p className="billing-plan-box__data-field-taxes">* taxes may apply</p>
        </div>
      </div>
    </>
  );

  return (
    <div className={classnames('user-panel auto-height', { 'background-dark-theme': hasPermissions })}>
      <div className="billing-plan-box">
        <div className="billing-plan-box__chevrons">
          <SVGInline
            svg={backChevronIcon}
            className={classnames('billing-plan-box__chevrons-icon', { disabled: !allowedPrevStep })}
            onClick={() => allowedPrevStep && setPlanPage(planPage - 1)}
          />
          <span>{`${planPage} of ${subsList.items?.length}`}</span>
          <SVGInline
            svg={nextChevronIcon}
            className={classnames('billing-plan-box__chevrons-icon', { disabled: !allowedNextStep })}
            onClick={() => allowedNextStep && setPlanPage(planPage + 1)}
          />
        </div>
        <List perPage={planPage} withoutParent list={subsList} dispatchList={dispatchSubs} />
      </div>
      <div className="billing-history-box">
        <div className="billing-history-box__header">
          <span>Billing history</span>
          <div className="billing-history-box__header-search">
            <SearchInput
              className="billing-history-box__header-search__input"
              svgClassName="billing-history-box__header-search__svg"
              onSearch={(query) => setQ(query)}
              placeholder=""
            />
          </div>
        </div>
        <div className="billing-history-box__table">
          <table>
            <tr>
              <th>Date & Time (EST)</th>
              <th>Product Name</th>
              <th>Amount</th>
              <th>Payment Via</th>
              <th>Status</th>
              <th>Receipt</th>
            </tr>
            <List withoutParent list={paymentsList} dispatchList={dispatchPayments} />
          </table>
        </div>
      </div>
      <div className="library__gradient" />
    </div>
  );
});

export default Billing;
