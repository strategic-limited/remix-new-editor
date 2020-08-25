import React, { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';
import useUIStore from '../../../hooks/useUIStore';
import useUserStore from '../../../hooks/useUserStore';
import { iconAlignmentHorizontal, iconPositionVertical, padding, TEXT_POSITION } from '../../../../lib/constants/settings/vrtext-element';

import { LABEL_CLICK_TO_PHONE } from '../../../../lib/constants/popcorn';
import PersonalizeButton from '../../../common/personalization/PersonalizeButton';

import { addToken, wrapTokens } from '../../../../lib/utils/tokens-helper';
import { FEATURES } from '../../../../lib/constants/features';

const Basic = observer(({ values, fields, onChange }) => {
  const [positionHorizontal, setPositionHorizontal] = useState();
  const [positionVertical, setPositionVertical] = useState();

  const { openAnimation } = useUIStore();
  const { currentUser: user, isfeatureEnabled: checkStateFeature } = useUserStore();

  const {
    start,
    end,
    text,
    caretOffset,
    urlCaretOffset,
    htmlText,
    linkUrl,
    htmlUrl,
    linkTarget,
    callNotifyAddress,
    rotation,
    width,
    height,
    left,
    top,
    opacity,
  } = values;
console.log('values => ', values)
  // const elementWidth = React.useMemo(() => width || fields.width.default, [width]);
  // const elementHeight = React.useMemo(() => height || fields.height.default, [width]);

  const onAddTextToken = useCallback((token) => {
    const result = addToken(text, token, caretOffset);
    onChange({ text: result, htmlText: wrapTokens(result) });
  }, [text, caretOffset, onChange]);

  const onAddUrlToken = useCallback((token) => {
    const result = addToken(linkUrl, token, urlCaretOffset);
    onChange({ linkUrl: result, htmlUrl: wrapTokens(result) });
  }, [linkUrl, urlCaretOffset, onChange]);

  useEffect(() => {
    if (width) {
      setPositionHorizontal(null);
    }
  }, [width]);

  const textToRender = useMemo(() => {
    if (htmlText !== undefined) {
      return htmlText;
    } else if (htmlText === undefined && text !== undefined) {
      return wrapTokens(text);
    } else {
      return fields.htmlText.default;
    }
  }, [htmlText, text, fields]);

  const urlToRender = useMemo(() => {
    if (htmlUrl !== undefined) {
      return htmlUrl;
    } else if (linkUrl !== undefined) {
      return wrapTokens(linkUrl);
    } else {
      return '';
    }
  }, [htmlUrl, linkUrl]);

  return (
    <Fragment>
      <div className="text-container">
        <div className="text-container-time">
          <FieldBuilder
            value={start || fields.start.default}
            {...fields.start}
            className="input-time-position"
            onChange={onChange}
          />
          <FieldBuilder
            value={end || fields.end.default}
            {...fields.end}
            className="input-time-position"
            onChange={onChange}
          />
        </div>
      </div>
      <div>
        <div className="text-position-container">
          <span className="text-position-container-label text-settings-label">Text</span>
        </div>
        <FieldBuilder
          className="input-textarea-container"
          inputClassName="input-text-area"
          value={textToRender}
          {...fields.htmlText}
          onChange={onChange}
          updateCaret={(value) => onChange({ caretOffset: value })}
        />
      </div>
      <PersonalizeButton onAdd={onAddTextToken} />
      {/*<div>*/}
      {/*  <FieldBuilder*/}
      {/*    className="input-textarea-container"*/}
      {/*    inputClassName="input-backgroundTransparent"*/}
      {/*    value={opacity || fields.backgroundTransparent.default}*/}
      {/*    {...fields.backgroundTransparent}*/}
      {/*    onChange={onChange}*/}
      {/*  />*/}
      {/*</div>*/}
    </Fragment>
  );
});

Basic.propTypes = {
  values: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
    alignment: PropTypes.string,
    position: PropTypes.string,
    htmlText: PropTypes.string,
    linkUrl: PropTypes.string,
    callNotifyAddress: PropTypes.string,
    linkTarget: PropTypes.string,
    rotation: PropTypes.string,
    opacity: PropTypes.number,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    start: PropTypes.shape({}),
    end: PropTypes.shape({}),
    alignment: PropTypes.shape({}),
    position: PropTypes.shape({}),
    text: PropTypes.shape({}),
    linkUrl: PropTypes.shape({}),
    callNotifyAddress: PropTypes.shape({}),
    linkTarget: PropTypes.shape({}),
    rotation: PropTypes.shape({}),
  }),
  closeModal: PropTypes.func,
};

export default Basic;
