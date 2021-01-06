import React, {Fragment} from 'react';
import {POPCORN_ELEMENT_TYPES} from "../../../../lib/constants/popcorn";
import CombinedText from "../components/CombinedText";
import PropTypes from "../../../../lib/PropTypes";
import Basic from "./Basic";

const Text = ({ values, onChange, element: elementData }) => {
  const {
    htmlText,
    text,
    id,
    caretOffset,
    htmlUrl,
    linkUrl,
    callNotifyAddress,
    linkTarget,
    fontFamily,
    fontDecorations,
    fontColor,
    combinedId,
  } = values;

  return (
    <Fragment>
      <CombinedText
        {...values}
        onChange={newData => onChange({ ...newData, combinedItemId: values.id })}
        combinedId={elementData.id}
      />
    </Fragment>
  );
};

Text.propTypes = {
  values: PropTypes.shape().isRequired,
  element: PropTypes.shape().isRequired,
  onChange: PropTypes.func.isRequired,
};

export default Text;
