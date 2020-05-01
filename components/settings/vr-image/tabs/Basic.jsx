import React, { Fragment, useCallback } from 'react';

import PropTypes from '../../../../lib/PropTypes';
import * as popcornConstants from '../../../../lib/constants/popcorn';
import { addToken, wrapTokens } from '../../../../lib/utils/tokens-helper';

import FieldBuilder from '../../../form/FieldBuilder';
import PersonalizeButton from '../../../common/personalization/PersonalizeButton';

const Basic = ({ values, fields, onChange }) => {
  const { linkSrc, htmlUrl, htmlSrc, urlCaretOffset, src, paramCaretOffset } = values;
  console.log("src", src);

  const srcDefaultValue = fields[popcornConstants.SRC].default.replace(/[{}]/g, '').split(',');
  const srcPopcornValue = values[popcornConstants.SRC] ? values[popcornConstants.SRC].replace(/[{}]/g, '').split(',') : [];

  const onAddParam = useCallback((token) => {
    const result = addToken(src, token, paramCaretOffset);
    onChange({ src: result, htmlSrc: wrapTokens(result) });
  }, [src, paramCaretOffset, onChange]);

  const onAddUrlToken = useCallback((token) => {
    const result = addToken(linkSrc, token, urlCaretOffset);
    onChange({ linkSrc: result, htmlUrl: wrapTokens(result) });
  }, [linkSrc, urlCaretOffset, onChange]);

  // ToDo Add logic for transition button
  return (
    <Fragment>
      {/*<div className="vrimage-settings__block vrimage-settings__block--time">*/}
      {/*  <FieldBuilder*/}
      {/*    label={fields[popcornConstants.START].label}*/}
      {/*    type={fields[popcornConstants.START].type}*/}
      {/*    value={values[popcornConstants.START] || fields[popcornConstants.START].default}*/}
      {/*    name={popcornConstants.START}*/}
      {/*    onChange={onChange}*/}
      {/*    className="vrimage-settings__time"*/}
      {/*  />*/}
      {/*  <FieldBuilder*/}
      {/*    label={fields[popcornConstants.END].label}*/}
      {/*    type={fields[popcornConstants.END].type}*/}
      {/*    value={values[popcornConstants.END] || fields[popcornConstants.END].default}*/}
      {/*    name={popcornConstants.END}*/}
      {/*    onChange={onChange}*/}
      {/*    className="vrimage-settings__time"*/}
      {/*  />*/}
      {/*</div>*/}

      {/*<div className="vrimage-settings__block">*/}
      {/*  <div className="vrimage-settings__cell--first">*/}
      {/*    <FieldBuilder*/}
      {/*      inputClassName="input-text-area"*/}
      {/*      value={typeof (htmlSrc) !== 'undefined' ? htmlSrc : fields[popcornConstants.HTML_PARAM_NAME].default}*/}
      {/*      {...fields.htmlSrc}*/}
      {/*      onChange={onChange}*/}
      {/*      updateCaret={(value) => onChange({ paramCaretOffset: value })}*/}
      {/*      className="vrimage-settings__field"*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*  <div className="vrimage-settings__cell--second">*/}
      {/*    <PersonalizeButton*/}
      {/*      elementType={popcornConstants.POPCORN_ELEMENT_TYPES.IMAGE}*/}
      {/*      text="Personalized Image"*/}
      {/*      classNames="vrimage-settings__button"*/}
      {/*      onAdd={onAddParam}*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*</div>*/}

      {/*<div className="vrimage-settings__block">*/}
      {/*  <div className="vrimage-settings__cell--first">*/}
      {/*    <FieldBuilder*/}
      {/*      label={fields[popcornConstants.TITLE].label}*/}
      {/*      type={fields[popcornConstants.TITLE].type}*/}
      {/*      value={values[popcornConstants.TITLE] || fields[popcornConstants.TITLE].default}*/}
      {/*      name={popcornConstants.TITLE}*/}
      {/*      onChange={onChange}*/}
      {/*      className="vrimage-settings__field"*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*</div>*/}

      {/*<div className="vrimage-settings__block">*/}
      {/*  <div className="vrimage-settings__cell--first">*/}
      {/*    <FieldBuilder*/}
      {/*      value={htmlUrl || ''}*/}
      {/*      {...fields[popcornConstants.HTML_LINK_URL]}*/}
      {/*      onChange={onChange}*/}
      {/*      updateCaret={(value) => onChange({ urlCaretOffset: value })}*/}
      {/*      className="vrimage-settings__field"*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*  <div className="vrimage-settings__cell--second">*/}
      {/*    <PersonalizeButton*/}
      {/*      onAdd={onAddUrlToken}*/}
      {/*      classNames="vrimage-settings__button"*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*</div>*/}

      {/*<div className="vrimage-settings__block">*/}
      {/*  <div className="vrimage-settings__btn--block">*/}
      {/*    <p>Transition</p>*/}
      {/*    <button className="vrimage-settings__button vrimage-settings__button--little">Open Library</button>*/}
      {/*  </div>*/}
      {/*</div>*/}

      {/*<div className="vrimage-settings__block vrimage-settings__block--rotate">*/}
      {/*  <FieldBuilder*/}
      {/*    label={fields[popcornConstants.ROTATION].label}*/}
      {/*    type={fields[popcornConstants.ROTATION].type}*/}
      {/*    value={values[popcornConstants.ROTATION] || fields[popcornConstants.ROTATION].default}*/}
      {/*    name={popcornConstants.ROTATION}*/}
      {/*    onChange={onChange}*/}
      {/*    className="vrimage-settings__rotation"*/}
      {/*  />*/}
      {/*</div>*/}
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
    [popcornConstants.LINKSRC]: PropTypes.shape({
      type: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
    [popcornConstants.HTML_LINK_URL]: PropTypes.shape(),
  }),
};

export default Basic;
