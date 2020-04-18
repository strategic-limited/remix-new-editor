import React, { Fragment, useState } from 'react';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../../lib/PropTypes';
import { LIBRARY_TABS } from '../../../../lib/constants/library';

import useUIStore from '../../../hooks/useUIStore';

import FieldBuilder from '../../../form/FieldBuilder';
import DropzoneArea from '../../../media/DropzoneArea';

import arrowIcon from '../../../../public/static/images/arrow-red.svg';

import useProjectStore from '../../../hooks/useProjectStore';
import { DEFAULT_SETTINGS } from '../../../../lib/constants/settings';
import { POPCORN_ELEMENT_TYPES } from '../../../../lib/constants/popcorn';

const Basic = ({ values, fields, onChange, handleClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { setLibraryType } = useUIStore();
  const { addElement } = useProjectStore();

  const backToLibrary = () => {
    handleClose();
    setLibraryType(LIBRARY_TABS.IMAGE);
  };

  const selectImage = (item) => {
    addElement({ ...DEFAULT_SETTINGS[POPCORN_ELEMENT_TYPES.IMAGE], ...item, src: item.url });
  };

  return (
    <Fragment>
      <div className="image-presets__block">
        <div className="image-presets__cell--first">
          <FieldBuilder
            label={fields.title.label}
            type={fields.title.type}
            value={values.title ? values.title : fields.title.default}
            name="title"
            onChange={onChange}
            labelClassName="image-presets__label--input"
            className="image-presets__field"
          />
          <FieldBuilder
            label={fields.callNotifyAddress.label}
            type={fields.callNotifyAddress.type}
            value={values.callNotifyAddress
              ? values.callNotifyAddress : fields.callNotifyAddress.default}
            name="callNotifyAddress"
            onChange={onChange}
            labelClassName="image-presets__label--input"
            className="image-presets__field"
          />
        </div>
        <div className="image-presets__cell--second">
          <button className="image-presets__back" onClick={backToLibrary}>
            <SVGInline
              className="image-presets__arrow"
              svg={arrowIcon}
              cleanup={['arrow']}
            />
            <span>Back to Library</span>
          </button>
          <DropzoneArea
            onUploaded={selectImage}
            type={LIBRARY_TABS.IMAGE}
            multiple={false}
            startUpload={() => setIsLoading(true)}
            endUpload={() => setIsLoading(false)}
            isDisabled={isLoading}
            isArrows={false}
          />
        </div>
      </div>

      <div className="image-presets__block">
        <div className="image-presets__cell--first">
          <FieldBuilder
            label={fields.linkSrc.label}
            type={fields.linkSrc.type}
            value={values.linkSrc ? values.linkSrc : fields.linkSrc.default}
            name="linkUrl"
            onChange={onChange}
            labelClassName="image-presets__label--input"
            className="image-presets__field"
          />
        </div>
        <div className="image-presets__cell--second">
          <div className="image-presets__btn--block">
            <a href="#" className="image-presets__information">i</a>
            <button className="image-presets__btn">Personalize</button>
          </div>
        </div>
      </div>

      <div className="image-presets__block">
        <FieldBuilder
          label={fields.start.label}
          type={fields.start.type}
          value={values.start ? values.start : fields.start.default}
          name="start"
          onChange={onChange}
        />
        <FieldBuilder
          label={fields.end.label}
          type={fields.end.type}
          value={values.end ? values.end : fields.end.default}
          name="end"
          onChange={onChange}
        />
        <div className="image-presets__btn--block">
          <p>Transition</p>
          <button className="image-presets__btn">Open Library</button>
        </div>
      </div>

      <div className="image-presets__block">
        <FieldBuilder
          label={fields.rotation.label}
          type={fields.rotation.type}
          value={values.rotation ? values.rotation : fields.rotation.default}
          name="rotation"
          onChange={onChange}
          className="image-presets__rotation"
        />
        <FieldBuilder
          label={fields.cornerRadius.label}
          type={fields.cornerRadius.type}
          value={values.cornerRadius ? values.cornerRadius : fields.cornerRadius.default}
          name="cornerRadius"
          onChange={onChange}
          floatClassName="image-presets__checkbox"
        />
        {/* Todo add default FIELD */}
      </div>
    </Fragment>
  );
};

Basic.propTypes = {
  values: PropTypes.shape({
    start: PropTypes.number,
    end: PropTypes.number,
    linkSrc: PropTypes.string,
    title: PropTypes.string,
    callNotifyAddress: PropTypes.string,
    rotation: PropTypes.number,
    cornerRadius: PropTypes.number,
  }),
  onChange: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  fields: PropTypes.shape({
    start: PropTypes.object,
    end: PropTypes.object,
    linkSrc: PropTypes.object,
    title: PropTypes.object,
    callNotifyAddress: PropTypes.object,
    rotation: PropTypes.object,
    cornerRadius: PropTypes.object,
  }),
};

export default Basic;
