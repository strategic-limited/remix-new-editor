import React, { Component } from 'react';
import PropTypes from '../../../lib/PropTypes';
import {inject, observer} from 'mobx-react';

@inject('projectStore')
@observer
class SharePanel extends Component {
  render () {
    const { items, projectStore } = this.props;
    let { optinCode } = projectStore.item;

    return (
      <div>
        {items.map(({ label, action }) => {
            return (
              <button type="button" key={label} onClick={action}
                      disabled={label === 'Opt-in/Retarget' ? !optinCode : false}
              >
                {label}
              </button>
            )
          }
        )}
      </div>
    )
  };
}

SharePanel.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
  })).isRequired,
};

export default SharePanel;
