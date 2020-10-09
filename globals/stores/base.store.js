import requestCreator from '../../lib/requestCreator';

import { perPage as defaultPerPage } from '../../lib/constants/library';

export default class BaseStore {
  currentUser = null;

  common = {};

  constructor({
    request,
    common,
    isServer,
    currentUser = {},
  } = {}) {
    this.common = common;
    this.request = request;
    this.selfRequest = requestCreator(common.hostname, null, isServer, () => {});
    this.currentUser = currentUser;
  }

  getList = ({ page = 1, query = '', perPage = defaultPerPage, params, path, orderBy, filter }) => {
    const urlParams = new URLSearchParams({
      page,
      perPage,
    });
    if (query) {
      urlParams.append('q', query);
    }
    if (orderBy) {
      urlParams.append('orderBy', orderBy);
    }
    if (filter) {
      urlParams.append('filter', filter);
    }
    if (params) {
      Object.keys(params).forEach((key) => {
        urlParams.append(key, params[key]);
      });
    }
    return this.request(
      `${path}?${urlParams}`, {
        method: 'GET',
        headers: {
          'on-behalf': this.currentUser.id,
        },
      });
  }

  getAndUpdateList = async (props = {}) => {
    const { list, perPage, get = this.getList, getProps = {} } = props;
    list.updateOption('isLoading', true);
    const response = await get({ ...list, ...getProps });
    const items = list.page === 1 ? response : [...list.items, ...response];
    const hasMoreData = response.length === (perPage || defaultPerPage);
    list.updateOptions({
      items,
      hasMoreData,
      page: list.page + 1,
      isLoading: false,
    });
  }
}
