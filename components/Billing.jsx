import React, { useState } from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import SVGInline from 'react-svg-inline';

import useUserStore from './hooks/useUserStore';

import { ENTER_KEY } from '../lib/constants/keyCodes';

import searchIcon from '../public/static/svgImages/billing/search-icon.svg';

const Billing = observer(() => {
  const userStore = useUserStore();

  const [search, setSearch] = useState();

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
            <tr>
              <td>May 12, 2021</td>
              <td>Smart Evolution</td>
              <td>144,00 $</td>
              <td>MasterCard 5516 expiring 11/2021</td>
              <td>Active</td>
              <td>
                <button>Details</button>
              </td>
            </tr>
          </table>
          <div className="billing-history-box__table-buttons">
            <button disabled>Prev</button>
            <button>Next</button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default Billing;
