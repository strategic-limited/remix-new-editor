import React from 'react';
import SVGInline from 'react-svg-inline';
import { Button } from '@material-ui/core';

import missingGrantsIcon from '../../public/static/svgImages/missing-grants.svg';

const paymentUrl = 'https://videoremix.io/pricing';

const goToPayment = () => window.open(paymentUrl);

const MissingGrants = () => (
  <div className="missing-grants__screen">
    <SVGInline
      svg={missingGrantsIcon}
      className="missing-grants__icon"
    />
    <p className="text-main">
      Unable to access content
    </p>
    <p className="text-message">
      You don&#39;t have enough rights to use this editor.
    </p>
    <Button
      disableRipple
      onClick={goToPayment}
      className="go-to-payment_button"
      color="primary"
    >
      Go to payment
    </Button>
  </div>
);

export default MissingGrants;
