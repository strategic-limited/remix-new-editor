/**
 * Created by Eugene Butusov on 26/11/2018.
 */

const _ = require('lodash');
const request = require('request-json');
const {
  backend: {clientId, clientSecret, url},
} = require('../../config/config');

const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
const client = request.createClient(`http://${url}`, {
  headers: {Authorization: `Basic ${auth}`},
});

module.exports = (req, res, next) => {
  req.whiteLabel = {
    "_id": {
      "$oid": "5a9007349ab52100041dac27"
    },
    "updatedAt": {
      "$date": "2019-12-17T10:17:33.235Z"
    },
    "createdAt": {
      "$date": "2018-02-23T12:21:08.944Z"
    },
    "domain": "videoremix.io",
    "name": "VideoRemix",
    "supportLink": "https://digistrats.zendesk.com",
    "salesPage": "https://videoremix.io",
    "playback": {
      "hidePlaybackLogo": false,
      "hideSalesPage": false,
      "hideRemixButton": false,
      "sharing": true
    },
    "synchronized": {
      "projects": true,
      "editor": true
    },
    "tutorialsLink": "http://dashboard.vidcloud.io/tutorials",
    "__v": 0,
    "purchaseIntegrations": {
      "paypal": {
        "4567": {
          "subscriptionDuration": 86400000,
          "roles": [
            "5a9561d5bf05f9001c007621"
          ],
          "name": "test"
        },
        "42869": {
          "roles": []
        },
        "188214": {
          "roles": []
        },
        "630573": {
          "roles": [
            "5a90238b46ee70000ff17bde"
          ],
          "name": "Test Product"
        }
      },
      "jvzoo": {
        "214473": {
          "roles": []
        },
        "214474": {
          "roles": []
        },
        "214476": {
          "roles": []
        },
        "214478": {
          "roles": []
        },
        "214484": {
          "roles": []
        },
        "221842": {
          "roles": []
        },
        "221844": {
          "roles": []
        },
        "221846": {
          "roles": []
        },
        "221848": {
          "roles": []
        },
        "221850": {
          "roles": []
        }
      },
      "dealGuardian": {
        "4425": {
          "roles": []
        },
        "4421-1": {
          "roles": []
        },
        "4421-2": {
          "roles": []
        },
        "4421-3": {
          "trialDuration": 259200000,
          "roles": []
        },
        "4421-4": {
          "trialDuration": 259200000,
          "roles": []
        },
        "4421-5": {
          "roles": []
        },
        "4421-6": {
          "roles": []
        },
        "4421-7": {
          "roles": []
        },
        "4421-8": {
          "roles": []
        },
        "4421-9": {
          "roles": []
        },
        "4421-10": {
          "roles": []
        },
        "4423-1": {
          "roles": []
        }
      },
      "paykickstart": {
        "123": {
          "subscriptionDuration": [
            259200000,
            345600000,
            432000000
          ],
          "roles": [
            "5add86482a117f0010670938"
          ],
          "name": "wer"
        },
        "plan_D32u0nry4T8L1w": {
          "subscriptionDuration": 518400000,
          "roles": [
            "5a90238b46ee70000ff17bde"
          ],
          "name": "VideoRemix"
        }
      }
    },
    "theme": {
      "accent5Color": "#ffd8d9",
      "accent4Color": "#FF8A8D",
      "accent3Color": "#FF7276",
      "accent2Color": "#EB5054",
      "accent1Color": "#D3473C"
    },
    "miscellaneous": {
      "intercomRedirect": false,
      "cdnUrl": "https://int-cdn.videoremix.io"
    },
    "stripe": {
      "secretKey": "sk_test_JpduelHhi877gxKpxcAh3213",
      "publishableKey": "pk_test_CoBVYAUEBi5DLwgGqs2zrXM0",
      "endpointSecret": "whsec_FsdwuXyIuXEYIEWj0V8iQGCPtPiXmLeV"
    },
    "owner": {
      "$oid": "5a9007349ab52100041dac25"
    },
    "strategiesLink": "https://projects.videoremix.io/en-US/alchemy-course",
    "privacyPolicyLink": "https://videoremix.io/privacy/",
    "go": {
      "tutorialsLink": "https://projects.videoremix.io/strategy-course?course=5b17f9f5cf295900145d416b&section=1",
      "alternateName": "GO",
      "contentRoles": {
        "cta": {
          "$oid": "5afb596b0561e100042192fc"
        },
        "nicheScripts": {
          "$oid": "5afb596b0561e100042192fb"
        },
        "templates": {
          "$oid": "5af2ed897a64e900041d47cb"
        }
      },
      "defaultProject": {
        "$oid": "5b0eb4284d5dc6000f59178e"
      }
    },
    "termsOfServiceLink": "http://dashboard.vidcloud.io/terms-of-service/"
  };
  req.whiteLabel.getApiUrl = function () {
    return `http://${process.env.API_PREFIX}.${req.whiteLabel.domain}`;
  };
  req.whiteLabel.getBackendUrl = function () {
    return `http://${process.env.API_PREFIX}.${req.whiteLabel.domain}`;
  };
  req.whiteLabel.getEditorUrl = function () {
    return `http://${process.env.EDITOR_PREFIX}.${req.whiteLabel.domain}`;
  };
  req.whiteLabel.getLoginUrl = function () {
    return `http://${process.env.LOGIN_PREFIX}.${req.whiteLabel.domain}`;
  };
  req.whiteLabel.getProjectsUrl = function () {
    return `http://${process.env.PROJECTS_PREFIX}.${req.whiteLabel.domain}`;
  };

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
