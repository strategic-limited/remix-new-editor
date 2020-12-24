import React, { Fragment, useState, useMemo } from 'react';
import SVGInline from 'react-svg-inline';

import DropButton from '../../../media/DropButton';
import FieldBuilder from '../../../form/FieldBuilder';
import SetAsDefaultCheckbox from '../../default-settings/SetAsDefaultCheckbox';

import useUIStore from '../../../hooks/useUIStore';
import useUserStore from '../../../hooks/useUserStore';
import useModalStore from '../../../hooks/useModalStore';
import useProjectStore from '../../../hooks/useProjectStore';

import { FEATURES } from '../../../../lib/constants/features';
import { LIBRARY_TABS } from '../../../../lib/constants/library';
import * as popcornConstants from '../../../../lib/constants/popcorn';
import { TUI_IMAGE_EDITOR_MODAL } from '../../../../lib/constants/modals';
import { INITIAL_VALUES } from '../../../../lib/constants/settings/image';
import { EXTRA_MENU } from '../../../../lib/constants/imageEditor/tuiEditor';

import arrowIcon from '../../../../public/static/images/arrow-red.svg';

import PropTypes from '../../../../lib/PropTypes';

import { HINTS } from '../../../../lib/constants/text-info';
import {POPCORN_ELEMENT_TYPES} from "../../../../lib/constants/popcorn";
import LottieEditor from "../../../common/LottieEditor";
import CombinedText from '../components/CombinedText';
import {wrapTokens} from "../../../../lib/utils/tokens-helper";

const Basic = ({ values, fields, onChange, element: elementData }) => {
  return (
    <Fragment>
      <div className="combined-settings__time">
        <FieldBuilder
          label={fields[popcornConstants.START].label}
          type={fields[popcornConstants.START].type}
          value={values[popcornConstants.START] || fields[popcornConstants.START].default}
          name={popcornConstants.START}
          onChange={onChange}
          className="combined-settings__time-block"
          element={elementData}
        />
        <FieldBuilder
          label={fields[popcornConstants.END].label}
          type={fields[popcornConstants.END].type}
          value={values[popcornConstants.END] || fields[popcornConstants.END].default}
          name={popcornConstants.END}
          onChange={onChange}
          className="combined-settings__time-block"
          element={elementData}
        />
      </div>
      {values.items && values.items.length && (
        <div className="combined-settings__animation">
          {
            values.items.map(el => {
              if (el.type === POPCORN_ELEMENT_TYPES.JSON_ANIMATION) {
                return (
                  <LottieEditor
                    showPreview={false}
                    file={el.url}
                    setColor={colors => onChange({ colors, combinedItemId: el.id })}
                    value={el.colors}
                    className="json-animation-preview"
                    key={el.id}
                  />
                );
              }
              return null;
            })
          }
        </div>
      )}
      {values.items && values.items.length && (
        values.items.map((el, i) => {
          if (el.type === POPCORN_ELEMENT_TYPES.TEXT) {
            return (
              <CombinedText
                key={el.id}
                {...el}
                onChange={newData => onChange({ ...newData, combinedItemId: el.id })}
                itemIndex={i + 1}
                combinedId={elementData.id}
              />
            );
          }
          return null;
        })
      )}
    </Fragment>
  );
};

Basic.propTypes = {
  values: PropTypes.shape({
    items: PropTypes.array.isRequired,
  }).isRequired,
  element: PropTypes.shape({
    id: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    popcornOptions: PropTypes.shape().isRequired,
    track: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]).isRequired,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
};

export default Basic;
