import React, { Fragment, useCallback, useMemo } from 'react';
import { observer } from 'mobx-react';

import PropTypes from '../../../../lib/PropTypes';

import FieldBuilder from '../../../form/FieldBuilder';

import PersonalizeButton from '../../../common/personalization/PersonalizeButton';

import { addToken, wrapTokens } from '../../../../lib/utils/tokens-helper';

const Basic = observer(({ options, fields, onChange }) => {
  const {
    start,
    end,
    text,
    caretOffset,
    htmlText,
  } = options;

  const handleChange = (value, options) => {
    let newOptions = { ...value };
    if (options) {
      newOptions = { ...newOptions, ...options };
    }
    onChange(newOptions);
  };

  const onAddTextToken = useCallback((token) => {
    const result = addToken(text, token, caretOffset);
    onChange({ text: result, htmlText: wrapTokens(result) });
  }, [text, caretOffset, onChange]);

  const textToRender = useMemo(() => {
    if (htmlText !== undefined) {
      return htmlText;
    } else if (htmlText === undefined && text !== undefined) {
      return wrapTokens(text);
    } else {
      return fields.htmlText.default;
    }
  }, [htmlText, text, fields]);

  return (
    <Fragment>
      <div className="time-section">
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
      <div className="text-section">
        <span className="text-settings-label">Text</span>
        <FieldBuilder
          className="input-textarea-container"
          inputClassName="input-text-area"
          value={textToRender}
          {...fields.htmlText}
          onChange={(field, options) => handleChange(field, options)}
          updateCaret={(value) => onChange({ caretOffset: value })}
        />
      </div>
      <PersonalizeButton onAdd={onAddTextToken} />
    </Fragment>
  );
});

Basic.propTypes = {
  options: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
    htmlText: PropTypes.string,
  }),
  onChange: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    start: PropTypes.shape({}),
    end: PropTypes.shape({}),
    text: PropTypes.shape({}),
    htmlText: PropTypes.shape({}),
  }),
};

export default Basic;
