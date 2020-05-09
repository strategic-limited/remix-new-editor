import React from 'react';

import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';

const IntegrationsTab = ({ values, fields, onChange }) => (
  <div>
    <FieldBuilder
      values={values.webhookEnabled || fields.webhookEnabled.default}
      onChange={onChange}
      {...fields.webhookEnabled}
    />
    <FieldBuilder
      values={values.webhook || fields.webhook.default}
      disabled={!values.webhookEnabled}
      onChange={onChange}
      {...fields.webhook}
      className="input-field-conatainer"
    />
    <FieldBuilder
      values={values.dialEnabled || fields.dialEnabled.default}
      onChange={onChange}
      {...fields.dialEnabled}
    />
    <FieldBuilder
      values={values.phone || fields.phone.default}
      onChange={onChange}
      {...fields.phone}
      className="input-field-conatainer"
    />
    <FieldBuilder
      values={values.callNotifyAddress || fields.callNotifyAddress.default}
      onChange={onChange}
      {...fields.callNotifyAddress}
      className="input-field-conatainer"
    />
    <FieldBuilder
      values={values.emailEnabled || fields.emailEnabled.default}
      onChange={onChange}
      {...fields.emailEnabled}
    />
    <FieldBuilder
      values={values.emailAddress || fields.emailAddress.default}
      onChange={onChange}
      {...fields.emailAddress}
    />
  </div>
);

IntegrationsTab.propTypes = {
  values: PropTypes.shape({
    webhookEnabled: PropTypes.bool,
    webhook: PropTypes.string,
    dialEnabled: PropTypes.bool,
    phone: PropTypes.string,
    callNotifyAddress: PropTypes.string,
    emailEnabled: PropTypes.bool,
    emailAddress: PropTypes.bool,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    webhookEnabled: PropTypes.bool,
    webhook: PropTypes.string,
    dialEnabled: PropTypes.bool,
    phone: PropTypes.string,
    callNotifyAddress: PropTypes.string,
    emailEnabled: PropTypes.bool,
    emailAddress: PropTypes.bool,
  }),
};

export default IntegrationsTab;
