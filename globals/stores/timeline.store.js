import { action, observable } from 'mobx';
import BaseStore from './base.store';

export default class TimelineStore {
  constructor(props) {
    this.projectStore = props.projectStore;
  }
}
