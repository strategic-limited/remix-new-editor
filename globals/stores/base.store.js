import requestCreator from '../../lib/requestCreator';

export default class BaseStore {
  currentUser = null;

  common = {};

  constructor({
    request,
    common,
    isServer,
    currentUser = {},
    assetsRequest,
  } = {}) {
    this.common = common;
    this.request = request;
    this.assetsRequest = assetsRequest;
    this.selfRequest = requestCreator(common.hostname, null, isServer, () => {});
    this.currentUser = currentUser;
  }
}
