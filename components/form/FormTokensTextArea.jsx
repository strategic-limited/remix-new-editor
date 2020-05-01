import React from 'react';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import ContentEditable from 'react-contenteditable';

import PropTypes from '../../lib/PropTypes';
import {
  catchCaretCharacterOffsetWithin,
  unwrapTokens,
  wrapTokens,
} from '../../lib/utils/tokens-helper';
import { ENTER_KEY } from '../../lib/constants/keyCodes';
import { MULTILINE } from '../../lib/constants/forms';

const FormTokensTextArea = observer((props) => {
  const {
    additionalFieldName,
    label,
    onChange,
    inputClassName,
    className,
    textClassName,
    value,
    variant,
    caretName,
    updateCaret,
  } = props;

  const onEdit = (e) => {
    let { target: { value: v } } = e;
    const text = unwrapTokens(v);
    v = wrapTokens(v);
    const caretOffset = catchCaretCharacterOffsetWithin(e);
    onChange(v, { [caretName]: caretOffset, [additionalFieldName]: text });
  };

  const onClick = (e) => {
    const caretOffset = catchCaretCharacterOffsetWithin(e);
    updateCaret({ [caretName]: caretOffset });
  };

  const onKeyPress = (e) => {
    if (variant !== MULTILINE && e.which === ENTER_KEY) {
      e.preventDefault();
    }
  };

  return (
    <div className={classnames('container-tokens-textarea', className)}>
      {label && <p className={classnames('text-area-label', textClassName)}>{label}</p>}
      <ContentEditable
        className={classnames(inputClassName, 'text-area', variant)}
        tagName="pre"
        html={wrapTokens(value) || ''}
        onChange={onEdit}
        onClick={onClick}
        onKeyPress={onKeyPress}
      />
    </div>
  );
});
FormTokensTextArea.propTypes = {
  label: PropTypes.string,
  value: PropTypes.string,
  variant: PropTypes.string,
  className: PropTypes.string,
  textClassName: PropTypes.string,
  inputClassName: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  additionalFieldName: PropTypes.string,
  updateCaret: PropTypes.func.isRequired,
  caretName: PropTypes.string.isRequired,
};

export default FormTokensTextArea;
