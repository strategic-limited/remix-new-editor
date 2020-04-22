import React from 'react';
import TextField from '@material-ui/core/TextField';
import classnames from 'classnames';
import ContentEditable from 'react-contenteditable';

import PropTypes from '../../lib/PropTypes';

const FormContentEditableTextArea = (props) => {
  const {
    label,
    text,
    onChange,
    inputClassName,
    className,
    textClassName,
    placeholder,
    value,
    rows,
    variant,
    inputRef,
  } = props;
  const onEdit = ({ target: { value: v } }) => {
    onChange(v);
  };

  {/*<TextField*/}
    {/*id={label}*/}
    {/*className={classnames(inputClassName, 'text-area')}*/}
    {/*value={value || ''}*/}
    {/*placeholder={placeholder}*/}
    {/*onChange={onEdit}*/}
    {/*label={!text && label}*/}
    {/*multiline*/}
    {/*rows={rows}*/}
    {/*variant={variant}*/}
    {/*inputRef={inputRef}*/}
  {/*/>*/}
  return (
    <div className={classnames('container-textarea', className)}>
      {text && label && <p className={classnames('text-area-label', textClassName)}>{label}</p>}
      <ContentEditable
        className={classnames(inputClassName, 'text-area', 'editable')}
        tagName="pre"
        html={value || ''} // innerHTML of the editable div
        onChange={onEdit} // handle innerHTML change
      />
    </div>
  );
};
FormContentEditableTextArea.propTypes = {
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
FormContentEditableTextArea.defaultProps = {
  label: '',
  rows: 3,
  variant: 'outlined',
};
export default FormContentEditableTextArea;
