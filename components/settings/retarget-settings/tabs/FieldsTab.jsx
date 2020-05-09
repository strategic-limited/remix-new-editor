import React, { useState } from 'react';
import SVGInline from 'react-svg-inline';

import FieldBuilder from '../../../form/FieldBuilder';
import trashIcon from '../../../../public/static/svgImages/common/trash.svg';
import burgerIcon from '../../../../public/static/svgImages/common/burger.svg';
import SortableList from "../../../common/SortableList";
import Layer from "../../../common/timeline/Layer";
import useProjectStore from "../../../hooks/useProjectStore";

// const item = [{ label: 'hello', value: 'hello' }, { label: 'man', value: 'man' }];
const FieldsTab = ({ values, fields, onChange }) => {
  console.log('elements', values.elements);
  const { moveElements } = useProjectStore();
  // const [inputsFields, setFieldInput] = useState(values.elements);

  const addField = () => {
    if (values.elements.length > 4) {
      return;
    } else {
      const newArr = values.elements.slice();
      const newElement = {
        type: 'singleline',
        label: 'Untitled',
        token: 'UNTITLED',
        id: values.elements.length++,
      };
      newArr.push(newElement);
      onChange({ elements: newArr });
    }
  };

  const onSortEnd = ({ oldIndex, newIndex }) => {
    if (oldIndex === newIndex) {
      return;
    }
    moveElements(oldIndex, newIndex);
  };

  const onRemove = (id) => {
    const newArrInputs = values.elements.filter(element => element.id !== id);
    if (newArrInputs.length) {
      onChange({ elements: newArrInputs });
    }
  };

  const ItemForm = () => (
    <div className="item-retarget-container">
      <SVGInline
        className="icon"
        classSuffix=""
        svg={burgerIcon}
        cleanup={['title']}
        alt="humburger"
      />
      <FieldBuilder
        type="email"
        inputClassName="item-retarget-container-input"
        onChange={onChange}
      />
      <FieldBuilder
        value={values.elements || fields.elements.default}
        {...fields.elements}
        onChange={onChange}
      />
      <div className="flex-center">
        <SVGInline
          className="icon"
          classSuffix=""
          svg={trashIcon}
          cleanup={['title']}
          alt="Remove item"
          data-tip="Remove item"
        />
        {/*<button onClick={() => onRemove(item.id)} className="icon icon-button svg-fix" type="button"/>*/}
        <button className="icon icon-button svg-fix" type="button"/>
      </div>
    </div>
  );

  return (
    <div className="retarget-fields-tab">
      <FieldBuilder
        value={values.caption || fields.caption.default}
        onChange={onChange}
        {...fields.caption}
      />
      <SortableList
        className="layers-settings"
        items={values.elements}
        onSortEnd={onSortEnd}
        component={ItemForm}
        idField="order"
        onRemove={(item) => onRemove(item.id)}
      />
      <div className="addfield-container">
        <button className="addfield-container-button" onClick={() => addField()}>+ Add Field</button>
      </div>
      <FieldBuilder
        value={values.privacyDisclaimer || fields.privacyDisclaimer.default}
        onChange={onChange}
        {...fields.privacyDisclaimer}
      />
      <FieldBuilder
        value={values.privacyPolicyCaption || fields.privacyPolicyCaption.default}
        onChange={onChange}
        {...fields.privacyPolicyCaption}
      />
      <FieldBuilder
        value={values.privacyPolicyLink || fields.privacyPolicyLink.default}
        onChange={onChange}
        {...fields.privacyPolicyLink}
      />
      <FieldBuilder
        value={values.btnText || fields.btnText.default}
        onChange={onChange}
        {...fields.btnText}
      />
    </div>
  );
};
export default FieldsTab;
