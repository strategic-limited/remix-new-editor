import React from 'react';

import FieldBuilder from '../../../form/FieldBuilder';
import DropzoneArea from '../../../media/DropzoneArea';
import DropButton from '../../../media/DropButton';
import { iconAlignmentAdvanced } from '../../../../lib/constants/settings/vrtext-element';

const StylesTab = () => (
  <div className="retarget-styles-tab">
    <FieldBuilder
      type="checkbox"
      name="checkbox"
      label="List Builder Deactivate"
    />
    <div className="brand-logo-container">
      <div className="upload-container">
        <FieldBuilder
          type="input"
          name="input"
          label="Brand Logo URL"
        />
        <DropzoneArea type="image" />
        <DropButton type="image" />
      </div>
      <div className="upload-container">
        <FieldBuilder
          type="input"
          name="input"
          label="Brand Logo URL"
        />
        <DropzoneArea type="image" />
        <DropButton type="image" />
      </div>
    </div>
    <div>
      <div>
        <FieldBuilder
          type="checkbox"
          name="checkbox"
          label="Enable skip button"
        />
        <div className="select-container">
          <div className="select-container-numbers">
            <FieldBuilder
              type="number"
              name="number"
              label="Width"
              className="width-container"
            />
            <FieldBuilder
              type="number"
              name="number"
              label="Height"
              className="height-container"
            />
          </div>
          <FieldBuilder
            type="select"
            name="select"
            label="Font"
          />
        </div>
        <div className="caption-container">
          <div className="caption-container-radio">
            <label className="form-control-label">Caption Alignment</label>
            <FieldBuilder
              // value={alignment || fields.alignment.default}
              name="sad"
              type="radio"
              // label="Caption alignment"
              // onChange={onChange}
              radioContainer="radio-container"
              containerClass="text-radio-container"
              items={iconAlignmentAdvanced}
            />
          </div>
          <FieldBuilder
            type="slider"
            name="slider"
            label="Caption Font Size"
            containerClassName="caption-container-slider"
          />
        </div>
      </div>
      <div className="color-container">
        <div className="color-container-font">
          <FieldBuilder
            type="color"
            name="fontColor"
            label="Font COlor"
          />
          <FieldBuilder
            type="slider"
            name="fontSize"
            label="Font Size"
          />
        </div>
        <div className="color-container-inner">
          <FieldBuilder
            type="color"
            name="innerColor"
            label="innerColor"
            className="inner-color"
          />
          <div className="number-container">
            <FieldBuilder
              type="number"
              name="innerWidth"
              label="Inner Width"
            />
            <FieldBuilder
              type="numer"
              name="innerHeight"
              label="Inner Height"
            />
          </div>
        </div>
        <FieldBuilder
          name="innerOpacity"
          type="slider"
          label="Inner Opacity"
          containerClassName="inner-slider-container"
          sliderClassName="inner-slider"
        />
      </div>
      <div className="background-color-container">
        <FieldBuilder
          name="innerOpacity"
          type="color"
          label="Background color"
        />
        <FieldBuilder
          name="innerOpacity"
          type="color"
          label="Background color"
        />
        <FieldBuilder
          name="innerOpacity"
          type="color"
          label="Button Font Color"
        />
        <FieldBuilder
          name="innerOpacity"
          type="select"
          label="Button Border radius"
        />
        <FieldBuilder
          name="innerOpacity"
          type="color"
          label="Button Background color"
        />
        <FieldBuilder
          name="innerOpacity"
          type="select"
          label="Transition"
        />
      </div>
    </div>
  </div>
);

export default StylesTab;
