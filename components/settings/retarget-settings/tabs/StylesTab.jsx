import React, { useCallback } from 'react';

import FieldBuilder from '../../../form/FieldBuilder';
import DropzoneArea from '../../../media/DropzoneArea';
import DropButton from '../../../media/DropButton';
import { iconAlignmentAdvanced } from '../../../../lib/constants/settings/vrtext-element';
import fonts from '../../../../lib/constants/fonts';
import GoogleFontsLoader from '../../../wizard/editor/GoogleFontsLoader';
import useProjectStore from '../../../hooks/useProjectStore';

const StylesTab = ({ showed, values, fields, onChange }) => {
  const { retarget } = useProjectStore();

  const toggleRetarget = () => {
    if (showed) {
      retarget.start();
    } else {
      retarget.end();
    }
    retarget.showed = showed;
  };

  return (
  <div className="retarget-styles-tab">
    <FieldBuilder
      value={showed}
      type="checkbox"
      name="showed"
      label="List Builder Deactivate"
      onChange={() => toggleRetarget()}
    />
    <div className="brand-logo-container">
      <div className="upload-container">
        <FieldBuilder
          type="input"
          name="input"
          label="Brand Logo URL"
        />
        <DropzoneArea type="image"/>
        <DropButton type="image"/>
      </div>
      <div className="upload-container">
        <FieldBuilder
          type="input"
          name="input"
          label="Brand Logo URL"
        />
        <DropzoneArea type="image"/>
        <DropButton type="image"/>
      </div>
    </div>
    <div>
      <div>
        <FieldBuilder
          value={values.enableSkipButton || fields.enableSkipButton.default}
          name={fields.enableSkipButton.name}
          {...fields.enableSkipButton}
          onChange={onChange}
        />
        <div className="select-container">
          <div className="select-container-numbers">
            <FieldBuilder
              value={typeof (values.width) !== 'undefined' ? values.width : fields.width.default}
              name={fields.width.name}
              {...fields.width}
              onChange={onChange}
              className="width-container"
            />
            <FieldBuilder
              value={values.height || fields.height.default}
              name={fields.height.name}
              {...fields.height}
              onChange={onChange}
              className="height-container"
            />
          </div>
          <GoogleFontsLoader fonts={fonts}/>
          <FieldBuilder
            value={values.fontFamily || fields.fontFamily.default}
            name={fields.fontFamily.name}
            {...fields.fontFamily}
            onChange={onChange}
          />
        </div>
        <div className="caption-container">
          <div className="caption-container-radio">
            <FieldBuilder
              value={values.captionAlignment || fields.captionAlignment.default}
              {...fields.captionAlignment}
              onChange={onChange}
              radioContainer="radio-container"
              containerClass="text-radio-container"
              items={iconAlignmentAdvanced}
            />
          </div>
          <FieldBuilder
            value={values.captionFontSize || fields.captionFontSize.default}
            {...fields.captionFontSize}
            onChange={onChange}
            minValue={1}
            containerClassName="caption-container-slider slider-element"
          />
        </div>
      </div>
      <div className="color-container">
        <div className="color-container-font">
          <FieldBuilder
            value={values.fontColor || fields.fontColor.default}
            {...fields.fontColor}
            onChange={onChange}
          />
          <FieldBuilder
            value={values.fontSize || fields.fontSize.default}
            {...fields.fontSize}
            onChange={onChange}
            containerClassName="slider-element"
          />
        </div>
        <div className="color-container-inner">
          <FieldBuilder
            value={values.innerColor || fields.innerColor.default}
            {...fields.innerColor}
            onChange={onChange}
            className="inner-color"
          />
          <div className="number-container">
            <FieldBuilder
              value={values.innerWidth || fields.innerWidth.default}
              {...fields.innerWidth}
              onChange={onChange}
            />
            <FieldBuilder
              value={values.innerHeight || fields.innerHeight.default}
              {...fields.innerHeight}
              onChange={onChange}
            />
          </div>
        </div>
        <FieldBuilder
          value={values.innerOpacity || fields.innerOpacity.default}
          {...fields.innerOpacity}
          onChange={onChange}
          containerClassName="inner-slider-container slider-element"
          sliderClassName="inner-slider"
        />
      </div>
      <div className="background-color-container">
        <FieldBuilder
          value={values.backgroundColor || fields.backgroundColor.default}
          {...fields.backgroundColor}
          onChange={onChange}
        />
        <FieldBuilder
          value={values.buttonBackground || fields.buttonBackground.default}
          {...fields.buttonBackground}
          onChange={onChange}
        />
        <FieldBuilder
          value={values.buttonFontColor || fields.buttonFontColor.default}
          {...fields.buttonFontColor}
          onChange={onChange}
        />
        <FieldBuilder
          value={values.buttonBorderRadius || fields.buttonBorderRadius.default}
          {...fields.buttonBorderRadius}
          onChange={onChange}
        />
        <FieldBuilder
          value={values.btnBottomBorder || fields.btnBottomBorder.default}
          {...fields.btnBottomBorder}
          onChange={onChange}
        />
        <FieldBuilder
          value={values.transition || fields.transition.defaultFontSelect}
          {...fields.transition}
          onChange={onChange}
        />
      </div>
    </div>
  </div>)
};

export default StylesTab;
