import React, { useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import useUserStore from './hooks/useUserStore';

import { ENTER_KEY } from '../lib/constants/keyCodes';

import searchIcon from '../public/static/svgImages/billing/search-icon.svg';

const Billing = observer(() => {
  const userStore = useUserStore();

  const testItems = [
    {
      id: 0,
      date: 'May 12, 2021',
      product: 'Smart Evolution',
      amount: 144.00,
      payment: 'MasterCard 5516 expiring 11/2021',
      status: true,
    },
    {
      id: 1,
      date: 'Jan 10, 2021',
      product: 'Smart Evolution',
      amount: 76.00,
      payment: 'Visa 7656 expiring 03/2023',
      status: true,
    },
    {
      id: 2,
      date: 'June 28, 2021',
      product: 'Smart Evolution',
      amount: 32.22,
      payment: 'MasterCard 8171 expiring 05/2022',
      status: false,
    },
  ];

  const [search, setSearch] = useState();
  const [page, setPage] = useState(1);

  const {
    hasPermissions,
  } = userStore;

  const onCancelPlan = () => {
    // TODO: Create method for cancel current plan in backend
  };

  const onInputChange = ({ target }) => {
    setSearch(target.value);
  };

  const onInputKeyDown = ({ keyCode }) => {
    if (keyCode === ENTER_KEY) {
      onSearchBilling();
    }
  };

  const onSearchBilling = () => {
    if (search) {
      // TODO: Create search method for items
    }
  };

  const getDetails = (id) => {
    console.log(id);
    // TODO: Create method for get details of billing
  };

  return (
    <div className={classnames('user-panel auto-height', { 'background-dark-theme': hasPermissions })}>
      <div className="billing-plan-box">
        <div className="billing-plan-box__header">
          <h3>Plan</h3>
          <button onClick={onCancelPlan}>
            Cancel
          </button>
        </div>
        <div className="billing-plan-box__data">
          <div className="billing-plan-box__data-field">
            <span>Subscription</span>
            <p>VR Socializer Main</p>
          </div>
          <div className="billing-plan-box__data-field">
            <span>Next Billing Date</span>
            <p>2021-02-16</p>
          </div>
          <div className="billing-plan-box__data-field">
            <span>Amount</span>
            <p>$37.00*</p>
            <p className="billing-plan-box__data-field-taxes">* taxes may apply</p>
          </div>
        </div>
      </div>
      <div className="billing-history-box">
        <div className="billing-history-box__header">
          <h3>Billing history</h3>
          <div className="billing-history-box__header-search">
            <input
              value={search}
              type="text"
              onChange={onInputChange}
              onKeyDown={onInputKeyDown}
            />
            <SVGInline
              svg={searchIcon}
              cleanup={['title']}
              onClick={onSearchBilling}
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
            {testItems.slice(page - 1, page).map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.product}</td>
                <td>{`${item.amount}$`}</td>
                <td>{item.payment}</td>
                <td>{item.status ? 'Active' : 'Not active'}</td>
                <td>
                  <button onClick={() => getDetails(item.id)}>Details</button>
                </td>
              </tr>
            ))}
          </table>
          <div className="billing-history-box__table-buttons">
            <button
              disabled={testItems.length > 0 && page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>
            <button
              disabled={testItems.length === page}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Billing;
