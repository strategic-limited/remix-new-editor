import React, { Component, useState } from 'react';
import { observer, inject } from 'mobx-react';
import {SortableContainer, SortableElement} from 'react-sortable-hoc';

import PropTypes from '../../lib/PropTypes';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import FormTextField from "../form/FormTextField";
import {optInTemplate} from "../../lib/generators/iframe";

const SortableItem = SortableElement(({value}) =>  <ListItem>{value}</ListItem>);
const SortableList = SortableContainer(({items}) => {
  return (
    <List  component="nav" aria-label="secondary">
      {items.map((value, index) => (
        <SortableItem key={`item-${value}`} index={index} value={value} />
      ))}
    </List>
  );
});

@inject('projectStore')
@observer
class OptInRetargetModal extends Component {
  // 1) Reorder personalized tokens by dragging as they defined at your form:
  // 2) Copy & Paste this embed code inside the custom HTML element:
  toggleTokens =({oldIndex, newIndex}) =>{
    const { projectStore } = this.props;
    const tokens = [ ...projectStore.personalizations.values() ];
    const swap = tokens[newIndex];
    tokens[newIndex] = tokens[oldIndex];
    tokens[oldIndex] = swap;
    projectStore.updatePersonalizations(tokens)

  }

  render() {
    const tokens = [ ...this.props.projectStore.personalizations.values() ];

    return (
      <div className="opt-in-retarget-modal">
        <SortableList items={tokens} onSortEnd={this.toggleTokens} />
        <FormTextField  disabled value={optInTemplate(tokens)} multiline />
      </div>
    );
  }
}

OptInRetargetModal.propTypes = {
  setHeader: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
};

export default OptInRetargetModal;
