import * as React from 'react';
import classnames from 'classnames';
import Grid from '@material-ui/core/Grid/Grid';
import SVGInline from 'react-svg-inline';

import PropTypes from '../../../../lib/PropTypes';
import socialIcon from '../../../../public/static/svgImages/popcorn/social.svg';

const IconElement = React.forwardRef(({ item, onSelect, ...rest }, ref) => {
  console.log(item);
  return (
    <Grid
      container
      className="popcorn-element icon-element"
      onClick={onSelect}
      ref={ref}
      title={item.title || item.htmlText || item.type}
      tabIndex={-1}
      {...rest}
    >
      <div className={classnames('inner-wrapper', 'popcorn-social')}>
        <SVGInline
          className="icon-btn"
          classSuffix="--inline"
          svg={socialIcon}
          cleanup={['title']}
        />
      </div>
      {item.title}
    </Grid>
  );
});

IconElement.propTypes = {
  item: PropTypes.shape({
    type: PropTypes.string.isRequired,
    title: PropTypes.string,
    htmlText: PropTypes.string,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default IconElement;
