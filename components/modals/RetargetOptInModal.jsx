import React, { useState, useRef } from 'react';
import { observer } from 'mobx-react';
import { SortableContainer, SortableElement } from 'react-sortable-hoc';
import Box from '@material-ui/core/Box';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import Button from '@material-ui/core/Button';

import { optInTemplate } from '../../lib/generators/iframe';
import FormTextArea from '../form/FormTextArea';
import useProjectStore from '../hooks/useProjectStore';

const SortableItem = SortableElement(({ value }) => <ListItem>{value}</ListItem>);
const SortableList = SortableContainer(({ items }) => (
  <List component="nav" aria-label="secondary">
    {items.map((value, index) => (
      <SortableItem
        key={`sortable-item-${value + index}`}
        index={index}
        sortIndex={index}
        value={value}
      />
    ))}
  </List>
));


const RetargetOptInModal = observer(({ handleClose }) => {
  const projectStore = useProjectStore();
  const { personalizations } = projectStore;
  const [tokens, toggleTokens] = useState([...personalizations.values()]);
  const textareaRef = useRef();

  const toggle = ({ oldIndex, newIndex }) => {
    const swap = tokens[newIndex];
    tokens[newIndex] = tokens[oldIndex];
    tokens[oldIndex] = swap;
    toggleTokens(tokens);
    const textarea = textareaRef.current;
    textarea.select();
  };
  const clickDone = () => {
    handleClose();
  };

  return (
    <div className="retarget-opt-in-modal">
      <Box> 1) Reorder personalized tokens by dragging as they defined at your form:</Box>
      <SortableList items={tokens} onSortEnd={toggle} />
      <Box> 2) Copy & Paste this embed code inside the custom HTML element:</Box>
      <FormTextArea
        inputClassName="opt-in-textarea"
        rows="10"
        inputRef={textareaRef}
        value={optInTemplate(tokens)}
        multiline
        onChange={() => {}}
      />
      <Box>
        <Button variant="outlined" color="default" className="done-button" onClick={clickDone}>Done</Button>
      </Box>
    </div>
  );
});

export default RetargetOptInModal;
