import React from 'react';
import PropTypes from 'prop-types';
import Gallery from 'react-masonry-infinite';
import { Grid, Button } from '@material-ui/core';

import { LibrarySpinner } from '../../media/Loader';

const Row = ({ title, onSelect }) => {
  return (
    <Grid container xs={12} direction="row">
      <Grid item xs={9}><span>{title}</span></Grid>
      <Grid item xs={3}>
        {/* TODO: fix styles */}
        <Button onClick={onSelect} style={{ color: 'white' }}>use</Button>
      </Grid>
    </Grid>
  );
};

Row.propTypes = {
  title: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

const NicheScriptsGrid = (props) => {
  const { items, loadMore, hasMore, inWindow, onSelect, initialLoad } = props;
  const sizes = [
    { columns: 1, gutter: 20 },
  ];

  return (
    <Gallery
      initialLoad={initialLoad}
      hasMore={hasMore}
      className="tg-niche-scripts-items scripts-gallery"
      loadMore={loadMore}
      useWindow={inWindow}
      loader={<LibrarySpinner />}
      sizes={sizes}
    >
      <Grid container direction="row">
        {
          items
            .map(item => <Row key={item._id} title={item.title} onSelect={() => onSelect(item)} />)
        }
      </Grid>
    </Gallery>
  );
};

NicheScriptsGrid.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  })),
  loadMore: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
  hasMore: PropTypes.bool.isRequired,
  initialLoad: PropTypes.bool,
  inWindow: PropTypes.bool,
};

NicheScriptsGrid.defaultProps = {
  inWindow: false,
  initialLoad: false,
};

export default NicheScriptsGrid;
