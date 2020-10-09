import PropTypes from '../PropTypes';

const ListPropType = PropTypes.shape({
  isLoading: PropTypes.bool.isRequired,
  hasMoreData: PropTypes.bool.isRequired,
  route: PropTypes.string.isRequired,
  orderBy: PropTypes.string,
  filter: PropTypes.shape({}),
  page: PropTypes.number.isRequired,
  items: PropTypes.arrayOrObservableArray.isRequired,
});

export default ListPropType;
