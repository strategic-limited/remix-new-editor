import React, { Component } from 'react';
import { observer, inject } from 'mobx-react';
import { SortableContainer, SortableElement } from 'react-sortable-hoc';
import Box from '@material-ui/core/Box';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';

import { optInTemplate } from '../../lib/generators/iframe';
import FormTextArea from '../form/FormTextArea';

const SortableItem = SortableElement(({ value }) => <ListItem>{ value }</ListItem>);
const SortableList = SortableContainer(({ items }) => <List component="nav" aria-label="secondary">{items.map((value, index) => (<SortableItem key={`item-${value}`} index={index} value={value} />))}</List>);

@inject('projectStore')
@observer
class RetargetOptInModal extends Component {
  constructor(props) {
    super(props);
    this.textareaRef = React.createRef();
  }

  toggleTokens =({ oldIndex, newIndex }) => {
    const { projectStore } = this.props;
    const { personalizations } = projectStore;
    const tokens = [...personalizations.values()];
    const swap = tokens[newIndex];
    tokens[newIndex] = tokens[oldIndex];
    tokens[oldIndex] = swap;
    projectStore.updatePersonalizations(tokens);
    const textarea = this.textareaRef.current;
    textarea.select();
  }

  render() {
    const { projectStore: { personalizations } } = this.props;
    const tokens = [...personalizations.values()];

    return (
      <div className="retarget-opt-in-modal">
        <Box> 1) Reorder personalized tokens by dragging as they defined at your form:</Box>
        <SortableList items={tokens} onSortEnd={this.toggleTokens} />
        <Box> 2) Copy & Paste this embed code inside the custom HTML element:</Box>
        <FormTextArea
          inputClassName="opt-in-textarea"
          rows="10"
          inputRef={this.textareaRef}
          disabled
          value={optInTemplate(tokens)}
          multiline
        />
      </div>
    );
  }
}

export default RetargetOptInModal;
