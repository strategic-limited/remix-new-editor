import React from 'react';
import FieldBuilder from '../../../form/FieldBuilder';

const IntegrationsTab = ({ values, fields, onChange }) => {

    return (
    <div>
        <FieldBuilder
          values={values.webhookEnabled || fields.webhookEnabled.default}
          onChange={onChange}
          {...fields.webhookEnabled}
        />
        <FieldBuilder
          values={values.webhook || fields.webhook.default}
          onChange={onChange}
          {...fields.webhook}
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
        />
        <FieldBuilder
          values={values.callNotifyAddress || fields.callNotifyAddress.default}
          onChange={onChange}
          {...fields.callNotifyAddress}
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
};

export default IntegrationsTab;
