import * as React from 'react';
import SVGInline from 'react-svg-inline';
import { observer } from 'mobx-react';
import classnames from 'classnames';
import PropTypes from '../../../lib/PropTypes';

import useProjectStore from '../../hooks/useProjectStore';
import useUserStore from '../../hooks/useUserStore';

import { showInfo } from '../../../lib/services/alertService';

import { RETARGET_OPT_IN_MODAL } from '../../../lib/constants/modals';

const ProducePanel = observer(({ items, tabs, setActiveTab }) => {
  const { modified, item: { allowedSocials } } = useProjectStore();
  const userStore = useUserStore();

  const { optinCodeEnabled } = userStore;
  const isFacebookAllowed = (allowedSocials === undefined || (allowedSocials && !allowedSocials.some(s => s === 'facebook')));
  const isRetargetModal = modalId => modalId === RETARGET_OPT_IN_MODAL;

  const onCLick = (action, alwaysOnDisplay) => {
    if (isRetargetModal(alwaysOnDisplay)) {
      if (isFacebookAllowed && !modified) {
        action();
      } else {
        showInfo('Please disable Facebook in our project to continue');
        setActiveTab(tabs[1].label);
      }
    } else if ((modified && alwaysOnDisplay)
      || ((allowedSocials && allowedSocials.length) || alwaysOnDisplay)) {
      action();
    } else {
      showInfo('Please allow Facebook and LinkedIn in our project to continue');
      setActiveTab(tabs[1].label);
    }
  };

  return (
    <div className="produce-block produce-panel">
      {items.map(({ label, action, icon, alwaysOnDisplay }) => (
        (((!alwaysOnDisplay || alwaysOnDisplay) && !isRetargetModal(alwaysOnDisplay))
          || (isRetargetModal(alwaysOnDisplay) && optinCodeEnabled)) && (
          <button
            type="button"
            key={label}
            onClick={() => onCLick(action, alwaysOnDisplay)}
            className={classnames('produce-panel__button', {
              'produce-panel__button--active':
              (isRetargetModal(alwaysOnDisplay) && isFacebookAllowed && modified)
              || (!isRetargetModal(alwaysOnDisplay) && modified && !alwaysOnDisplay)
              || (!isRetargetModal(alwaysOnDisplay)
                && allowedSocials && allowedSocials.length === 0 && !alwaysOnDisplay),
            })}
          >
            <SVGInline
              className="produce-panel__icon"
              svg={icon}
              cleanup={['title']}
            />
            {label}
          </button>
        )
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
  tabs: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
  })).isRequired,
  setActiveTab: PropTypes.func.isRequired,
};

export default ProducePanel;
