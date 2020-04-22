import React from 'react';
import SVGInline from 'react-svg-inline';
import { Button } from '@material-ui/core';
import noRightsIcon from '../../../public/static/svgImages/no-rights.svg';

const NoRights = () => (
  <div className="no-rights__screen">
    <SVGInline
      svg={noRightsIcon}
      className="no-rights__icon"
    />
    <p className="text-main">
      Unable to access content
    </p>
    <p className="text-message">
      You don&#39;t have enough rights to use this editor.
    </p>
    <Button className="go-to-payment_button" color="primary">Go to payment</Button>
  </div>
);

export default NoRights;
