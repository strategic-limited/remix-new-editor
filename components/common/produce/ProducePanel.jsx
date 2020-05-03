import * as React from 'react';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';
import classnames from 'classnames';

import PropTypes from '../../../lib/PropTypes';

import useProjectStore from '../../hooks/useProjectStore';

import { showInfo } from '../../../lib/services/alertService';

const ProducePanel = observer(({ items, tab, setActiveTab }) => {
  const { modified, item: { allowedSocials } } = useProjectStore();

  const onCLick = (action, alwaysOnDisplay, displayAfterModify) => {
    if (alwaysOnDisplay
      || ((allowedSocials && allowedSocials.length) || alwaysOnDisplay)
      || (!modified && displayAfterModify)) {
      action();
    } else if (modified && displayAfterModify) {
      showInfo('Please save a project');
      setActiveTab(tab);
    } else {
      showInfo('Please allow Facebook and LinkedIn in our project to continue');
      setActiveTab(tab);
    }
  };

  return (
    <div className="produce-block produce-panel">
      {items.map(({ label, action, icon, alwaysOnDisplay, displayAfterModify }) => (
        <button
          type="button"
          key={label}
          onClick={() => onCLick(action, alwaysOnDisplay, displayAfterModify)}
          className={classnames('produce-panel__button', {
            'produce-panel__button--active':
              alwaysOnDisplay
              || (allowedSocials && allowedSocials.length > 0)
              || (!modified && displayAfterModify),
          })}
        >
          <SVGInline
            className="produce-panel__icon"
            svg={icon}
            cleanup={['title']}
          />
          {label}
        </button>
      ))}
    </div>
  );
});

ProducePanel.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    action: PropTypes.func.isRequired,
    icon: PropTypes.string.isRequired,
  })).isRequired,
  tab: PropTypes.string.isRequired,
  setActiveTab: PropTypes.func.isRequired,
};

export default ProducePanel;
