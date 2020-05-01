import React, { Fragment, useCallback } from 'react';

import PropTypes from '../../../../lib/PropTypes';
import * as popcornConstants from '../../../../lib/constants/popcorn';
import { addToken, wrapTokens } from '../../../../lib/utils/tokens-helper';

import FieldBuilder from '../../../form/FieldBuilder';
import PersonalizeButton from '../../../common/personalization/PersonalizeButton';

const Basic = ({ values, fields, onChange }) => {
  const { linkSrc, htmlUrl, urlCaretOffset } = values;

  const srcDefaultValue = fields[popcornConstants.SRC].default.replace(/[{}]/g, '').split(',');
  const srcPopcornValue = values[popcornConstants.SRC] ? values[popcornConstants.SRC].replace(/[{}]/g, '').split(',') : [];

  const linkSrcDefaultValue = fields[popcornConstants.LINKSRC].default ? fields[popcornConstants.LINKSRC].default.replace(/[{}]/g, '').split(',') : [];
  const linkSrcPopcornValue = values[popcornConstants.LINKSRC] ? values[popcornConstants.LINKSRC].replace(/[{}]/g, '').split(',') : [];

  const onAddUrlToken = useCallback((token) => {
    const result = addToken(linkSrc, token, urlCaretOffset);
    onChange({ linkSrc: result, htmlUrl: wrapTokens(result) });
  }, [linkSrc, urlCaretOffset, onChange]);

  // ToDo Add logic for transition button
  return (
    <Fragment>
      <div className="vrimage-settings__block vrimage-settings__block--time">
        <FieldBuilder
          label={fields[popcornConstants.START].label}
          type={fields[popcornConstants.START].type}
          value={values[popcornConstants.START] || fields[popcornConstants.START].default}
          name={popcornConstants.START}
          onChange={onChange}
          className="vrimage-settings__time"
        />
        <FieldBuilder
          label={fields[popcornConstants.END].label}
          type={fields[popcornConstants.END].type}
          value={values[popcornConstants.END] || fields[popcornConstants.END].default}
          name={popcornConstants.END}
          onChange={onChange}
          className="vrimage-settings__time"
        />
      </div>

      <div className="vrimage-settings__block">
        <div className="vrimage-settings__cell--first">
          <FieldBuilder
            label={fields[popcornConstants.SRC].label}
            type={fields[popcornConstants.SRC].type}
            value={srcPopcornValue.length ? srcPopcornValue : srcDefaultValue}
            name={popcornConstants.SRC}
            className="vrimage-settings__field vrimage-settings__tags"
            disabled
          />
        </div>
        <div className="vrimage-settings__cell--second">
          <PersonalizeButton
            elementType={popcornConstants.POPCORN_ELEMENT_TYPES.IMAGE}
            text="Personalized Image"
            classNames="vrimage-settings__button"
          />
        </div>
      </div>

      <div className="vrimage-settings__block">
        <div className="vrimage-settings__cell--first">
          <FieldBuilder
            label={fields[popcornConstants.TITLE].label}
            type={fields[popcornConstants.TITLE].type}
            value={values[popcornConstants.TITLE] || fields[popcornConstants.TITLE].default}
            name={popcornConstants.TITLE}
            onChange={onChange}
            className="vrimage-settings__field"
          />
        </div>
      </div>

      <div className="vrimage-settings__block">
        {/*<div className="vrimage-settings__cell--first">*/}
        {/*  <FieldBuilder*/}
        {/*    label={fields[popcornConstants.LINKSRC].label}*/}
        {/*    type={fields[popcornConstants.LINKSRC].type}*/}
        {/*    value={linkSrcPopcornValue.length ? linkSrcPopcornValue : linkSrcDefaultValue}*/}
        {/*    name={popcornConstants.LINKSRC}*/}
        {/*    className="vrimage-settings__field vrimage-settings__tags"*/}
        {/*  />*/}
        {/*</div>*/}
        {/*<div className="vrimage-settings__cell--second">*/}
        {/*  <PersonalizeButton classNames="vrimage-settings__button" />*/}
        {/*</div>*/}
        <FieldBuilder
          value={htmlUrl || ''}
          {...fields.htmlUrl}
          className="input-url-position"
          onChange={onChange}
          updateCaret={(value) => onChange({ urlCaretOffset: value })}
        />
        <PersonalizeButton onAdd={onAddUrlToken} />
      </div>

      <div className="vrimage-settings__block">
        <div className="vrimage-settings__btn--block">
          <p>Transition</p>
          <button className="vrimage-settings__button vrimage-settings__button--little">Open Library</button>
        </div>
      </div>

      <div className="vrimage-settings__block vrimage-settings__block--rotate">
        <FieldBuilder
          label={fields[popcornConstants.ROTATION].label}
          type={fields[popcornConstants.ROTATION].type}
          value={values[popcornConstants.ROTATION] || fields[popcornConstants.ROTATION].default}
          name={popcornConstants.ROTATION}
          onChange={onChange}
          className="vrimage-settings__rotation"
        />
      </div>

      <div className="vrimage-settings__block">
        <FieldBuilder
          label={fields[popcornConstants.SCALE].label}
          type={fields[popcornConstants.SCALE].type}
          value={values[popcornConstants.SCALE] || fields[popcornConstants.SCALE].default}
          name={popcornConstants.SCALE}
          onChange={onChange}
          floatClassName="vrimage-settings__checkbox"
        />
      </div>
    </Fragment>
  );
};

Basic.propTypes = {
  values: PropTypes.shape({
    [popcornConstants.START]: PropTypes.number,
    [popcornConstants.END]: PropTypes.number,
    [popcornConstants.LINKSRC]: PropTypes.string,
    [popcornConstants.TITLE]: PropTypes.string,
    [popcornConstants.SRC]: PropTypes.string,
    [popcornConstants.ROTATION]: PropTypes.number,
    [popcornConstants.SCALE]: PropTypes.bool,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    [popcornConstants.START]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.number,
    }),
    [popcornConstants.END]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.number,
    }),
    [popcornConstants.SRC]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.string.isRequired,
    }),
    [popcornConstants.TITLE]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.string,
    }),
    [popcornConstants.ROTATION]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.number.isRequired,
    }),
    [popcornConstants.SCALE]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      default: PropTypes.bool.isRequired,
    }),
    [popcornConstants.LINKSRC]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  }),
};

export default Basic;
