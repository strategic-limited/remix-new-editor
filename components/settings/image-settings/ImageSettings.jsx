import React from 'react';
import { observer } from 'mobx-react';

// import PropTypes from '../../../lib/PropTypes';
import { BASIC } from '../../../lib/constants/settings/image';
import Basic from './tabs/Basic';

const TabMap = {
  [BASIC]: Basic,
};

const TextElement = observer((props) => {
  console.log(props);
  const { tab = BASIC, element, update, fields } = props;
  const Tab = TabMap[tab];

  return (
    <div className="vrtext-presets-form">
      {element && element.popcornOptions && (
        <Tab values={element.popcornOptions} onChange={(field) => update(field)} fields={fields} />
      )}
    </div>
  );
});

// TextElement.propTypes = {
//   element: PropTypes.shape({
//     id: PropTypes.number.isRequired,
//     name: PropTypes.string.isRequired,
//     track: PropTypes.number.isRequired,
//     popcornOptions: PropTypes.shape({
//       url: PropTypes.string,
//     }),
//   }).isRequired,
//   tab: PropTypes.string,
//   update: PropTypes.func.isRequired,
// };

export default TextElement;
