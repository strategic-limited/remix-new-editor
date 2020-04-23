import React from 'react';
import TextField from '@material-ui/core/TextField';
import classnames from 'classnames';
import ContentEditable from 'react-contenteditable';

import PropTypes from '../../lib/PropTypes';
import {catchCaretCharacterOffsetWithin, wrapTokens} from '../../lib/utils/tokens-helper';

const FormTokensTextArea = (props) => {
  const {
    label,
    text,
    onChange,
    inputClassName,
    className,
    textClassName,
    value,
    rows,
    variant,
    inputRef,
  } = props;
  const onEdit = (e) => {
    const a = e;
    let { target: { value: v } } = e;
    v = wrapTokens(v);
    catchCaretCharacterOffsetWithin(e);
    onChange(v);
    e.stopPropagation();
  };



  const onKeyDown = (e) => {
    console.info(e);
  }

  { /* <TextField */ }
  { /* id={label} */ }
  { /* className={classnames(inputClassName, 'text-area')} */ }
  { /* value={value || ''} */ }
  { /* placeholder={placeholder} */ }
  { /* onChange={onEdit} */ }
  { /* label={!text && label} */ }
  { /* multiline */ }
  { /* rows={rows} */ }
  { /* variant={variant} */ }
  { /* inputRef={inputRef} */ }
  { /* /> */ }
  return (
    <div className={classnames('container-textarea', className)}>
      {label && <p className={classnames('text-area-label', textClassName)}>{label}</p>}
      <ContentEditable
        className={classnames(inputClassName, 'text-area', variant)}
        tagName="pre"
        html={wrapTokens(value) || ''} // innerHTML of the editable div
        onChange={onEdit} // handle innerHTML change
        onKeyDown={onKeyDown}
      />
    </div>
  );
};
FormTokensTextArea.propTypes = {
  onChange: PropTypes.func,
  label: PropTypes.string,
  text: PropTypes.bool,
  className: PropTypes.string,
  inputClassName: PropTypes.string,
  textClassName: PropTypes.string,
  placeholder: PropTypes.string,
  rows: PropTypes.string,
  variant: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  inputRef: PropTypes.shape({}),
};
FormTokensTextArea.defaultProps = {
  label: '',
  rows: 3,
  variant: 'outlined',
};
export default FormTokensTextArea;
