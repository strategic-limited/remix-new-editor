import React, { useState, useEffect, useMemo } from 'react';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { Button, TextField } from '@material-ui/core';
import _ from 'lodash';

import PropTypes from '../../../lib/PropTypes';
import FormTextField from '../../form/FormTextField';

const validationSchema = yup.object({
  password: yup
    .string('Enter your password')
    .matches(
      '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!_\\-@#\\$%\\^&\\*])(?=.{0,})',
      'Must Contain One Uppercase, One Lowercase, One Number and one special case Character',
    )
    .min(8, 'Password should be of minimum 8 characters length')
    .max(100, 'Password should be of maximum 100 characters length')
    .required('Password is required'),
  repeatPassword: yup
    .mixed().oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Repeating password is required'),
  currentPassword: yup
    .string('Enter your current password')
    .min(8, 'Password should be of minimum 8 characters length')
    .required('Current password is required'),
});


const AccountPasswordField = ({ newPasswordValue }) => {
  const formik = useFormik({
    initialValues: {
      password: '',
      repeatPassword: '',
      currentPassword: '',
    },
    validationSchema,
    onSubmit: (values) => {
      alert(JSON.stringify(values, null, 2));
      // newPasswordValue(....)
    },
  });

  const hasErrors = React.useMemo(() => _.size(formik.errors), [formik.errors]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="user-panel__data-field">
        <span className="user-panel__data-field-label">
          Password
        </span>
        <FormTextField
          type="password"
          id="password"
          name="password"
          value={formik.values.password}
          onEdit={formik.handleChange}
          placeholder="********"
          // onFocus={onResetPasswordField}
          inputClass="user-panel__data-field-input"
          error={Boolean(formik.errors.password)}
          helperText={formik.errors.password}
        />
        <Button
          className="user-panel__data-field-link"
          // onClick={onClickLink}
          type="submit"
          disabled={hasErrors}
        >
          Confirm
        </Button>
      </div>
      <div className="user-panel__data-field">
        <span className="user-panel__data-field-label">
            Repeat password
        </span>
        <FormTextField
          id="repeatPassword"
          name="repeatPassword"
          type="password"
          value={formik.values.repeatPassword}
          onEdit={formik.handleChange}
          inputClass="user-panel__data-field-input"
          error={Boolean(formik.errors.repeatPassword)}
          helperText={formik.errors.repeatPassword}
        />
      </div>
      <div className="user-panel__data-field">
        <span className="user-panel__data-field-label">
            Current password
        </span>
        <FormTextField
          id="currentPassword"
          name="currentPassword"
          type="password"
          value={formik.values.currentPassword}
          onEdit={formik.handleChange}
          inputClass="user-panel__data-field-input"
          error={Boolean(formik.errors.currentPassword)}
          helperText={formik.errors.currentPassword}
        />
      </div>
    </form>
  );
};

AccountPasswordField.propTypes = {
  newPasswordValue: PropTypes.func.isRequired,
};

export default AccountPasswordField;
