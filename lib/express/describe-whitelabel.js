/**
 * Created by Eugene Butusov on 26/11/2018.
 */

const _ = require('lodash');
const request = require('request-json');
const {
  backend: { clientId, clientSecret, url },
} = require('../../config/config');

const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
const client = request.createClient(`http://${url}`, {
  headers: { Authorization: `Basic ${auth}` },
});

module.exports = (req, res, next) => {
  req.whiteLabel = {
    _id: '5a9007349ab52100041dac27',
    domain: 'videoremix.io',
    name: 'VideoRemix',
    supportLink: 'https://digistrats.zendesk.com',
    salesPage: 'https://videoremix.io',
    playback: {
      hidePlaybackLogo: false,
      hideSalesPage: false,
      hideRemixButton: false,
      sharing: true,
    },
    synchronized: {
      projects: true,
      editor: true,
    },
    tutorialsLink: 'http://dashboard.vidcloud.io/tutorials',
    __v: 0,
    purchaseIntegrations: {
      paykickstart: {
        123: {
          subscriptionDuration: [
            259200000,
            345600000,
            432000000,
          ],
          roles: [
            '5add86482a117f0010670938',
          ],
          name: 'wer',
        },
        plan_D32u0nry4T8L1w: {
          subscriptionDuration: 518400000,
          roles: [
            '5a90238b46ee70000ff17bde',
          ],
          name: 'VideoRemix',
        },
      },
      paypal: {
        42869: {
          roles: [],
        },
        188214: {
          roles: [],
        },
        630573: {
          roles: [
            '5a90238b46ee70000ff17bde',
          ],
          name: 'Test Product',
        },
      },
      jvzoo: {
        214473: {
          roles: [],
        },
        214474: {
          roles: [],
        },
        214476: {
          roles: [],
        },
        214478: {
          roles: [],
        },
        214484: {
          roles: [],
        },
        221842: {
          roles: [],
        },
        221844: {
          roles: [],
        },
        221846: {
          roles: [],
        },
        221848: {
          roles: [],
        },
        221850: {
          roles: [],
        },
      },
      dealGuardian: {
        4425: {
          roles: [],
        },
        '4423-1': {
          roles: [],
        },
        '4421-10': {
          roles: [],
        },
        '4421-9': {
          roles: [],
        },
        '4421-8': {
          roles: [],
        },
        '4421-7': {
          roles: [],
        },
        '4421-6': {
          roles: [],
        },
        '4421-5': {
          roles: [],
        },
        '4421-4': {
          trialDuration: 259200000,
          roles: [],
        },
        '4421-3': {
          trialDuration: 259200000,
          roles: [],
        },
        '4421-2': {
          roles: [],
        },
        '4421-1': {
          roles: [],
        },
      },
    },
    theme: {
      accent1Color: 'purple',
      accent2Color: 'pink',
      accent3Color: 'white',
      accent4Color: 'blue',
      accent5Color: 'pink',
    },
    miscellaneous: {
      intercomRedirect: false,
      cdnUrl: 'https://dev-cdn.videoremix.io',
    },
    stripe: {
      secretKey: 'sk_test_JpduelHhi877gxKpxcAh3213',
      publishableKey: 'pk_test_CoBVYAUEBi5DLwgGqs2zrXM0',
      endpointSecret: 'whsec_FsdwuXyIuXEYIEWj0V8iQGCPtPiXmLeV',
    },
    strategiesLink: 'https://projects.videoremix.io/en-US/alchemy-course',
    privacyPolicyLink: 'https://videoremix.io/privacy/',
    termsOfServiceLink: 'http://dashboard.vidcloud.io/terms-of-service/',
  };

  req.whiteLabel.getApiUrl = () => 'http://int-api.videoremix.io';
  req.whiteLabel.getBackendUrl = () => 'http://int-api.videoremix.io';

  req.whiteLabel.getEditorUrl = () => 'http://int-app.videoremix.io';
  req.whiteLabel.getLoginUrl = () => 'http://int-app.videoremix.io';
  req.whiteLabel.getProjectsUrl = () => 'http://int-projects.videoremix.io';
  const filter = {
    domain: req.whiteLabel.domain,
  };

  client
    .get(`/api/white-labels?filter=${JSON.stringify(filter)}`)
    .then((response) => {
      if (response.res.statusCode !== 200
        || !(response.body instanceof Array)
        || response.body.length === 0) {
        return next({
          error: 'There was an error on the login server',
          statusCode: response.statusCode,
        });
      }
      const whiteLabel = response.body[0];
      req.whiteLabel = _.assign(req.whiteLabel, whiteLabel);
      next();
    });
};
