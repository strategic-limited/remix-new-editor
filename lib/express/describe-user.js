/**
 * Created by Eugene Butusov on 26/11/2018.
 */

const request = require('request-json');
const {
  backend: { clientId, clientSecret, url },
} = require('../../config/config');

const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
const client = request.createClient(`http://${url}`, {
  headers: { Authorization: `Basic ${auth}` },
});

module.exports = (req, res, next) => {
  req.locals = req.locals || {};

  req.session.user = {
    "_id": {
      "$oid": "5a9007349ab52100041dac25"
    },
    "updatedAt": {
      "$date": "2020-04-29T05:14:25.140Z"
    },
    "createdAt": {
      "$date": "2018-02-23T12:21:08.332Z"
    },
    "usePasswordLogin": true,
    "isAdmin": true,
    "username": "superadmin",
    "email": "superadmin@digistrats.com",
    "fullName": "Administrator",
    "roles": [
      {
        "grantedAt": {
          "$date": "2018-06-04T16:00:00.000Z"
        },
        "_id": {
          "$oid": "5b1648a964362e000f1b976b"
        },
        "role": {
          "$oid": "5b0f13a1c0569e001ba7ca5f"
        }
      },
      {
        "grantedAt": {
          "$date": "2018-06-04T16:00:00.000Z"
        },
        "_id": {
          "$oid": "5b1648bd7d8121001a2ff1a3"
        },
        "role": {
          "$oid": "5af2ed897a64e900041d47cb"
        }
      },
      {
        "grantedAt": {
          "$date": "2018-06-04T10:37:21.866Z"
        },
        "_id": {
          "$oid": "5b1648d27d8121001a2ff1a4"
        },
        "role": {
          "$oid": "5afb596b0561e100042192fc"
        }
      },
      {
        "grantedAt": {
          "$date": "2018-06-04T10:37:21.779Z"
        },
        "_id": {
          "$oid": "5b1648fd64362e000f1b976d"
        },
        "role": {
          "$oid": "5a90238b46ee70000ff17bde"
        }
      },
      {
        "grantedAt": {
          "$date": "2018-03-08T21:40:21.902Z"
        },
        "_id": {
          "$oid": "5ddbe399832fc9001efdd80c"
        },
        "role": {
          "$oid": "5a9007349ab52100041dac21"
        }
      }
    ],
    "provider": "local",
    "location": "",
    "subscribeToWebmakerList": false,
    "sendEventCreationEmails": true,
    "prefLocale": "en-US",
    "verified": true,
    "authorityLevel": 0,
    "__v": 1,
    "hashedPassword": "$2a$12$QoGgaZUKKu/pL6qmFoYhPeYxIxSTdydFZ5W.nGMmhZ4S1YIuf6dHe",
    "whiteLabel": {
      "$oid": "5a9007349ab52100041dac27"
    },
    "lastLoggedIn": {
      "$date": "2020-04-29T05:14:25.139Z"
    },
    "tos": true,
    "apiKey": "oExx8fHSbIeS2fHfmcOb+tHWBrxwIpzQ3sgKtp93SgY6Skz4UqR56lo/nz0ZiSnT8shhDgdfa0T92ilT/Hs1Mg==",
    "designoProKey": "",
    "txtVideoKey": "eebxltUsGRJsatTeuHnl8jQbOvVlyLRgjipiPzv7",
    "youzign": {
      "token": "716727303d590cb460abcb9c4984eb6d",
      "key": "7f7727d11d89970fa2ec0529a1843a6a"
    },
    "dropMockKey": "bTzbENea9u3p35y726pn5xALu7KerQulOWxIPt0F",
    "pushSubscriptions": []
  }

  if (!req.session || !req.session.user) {
    return next();
  }

  client
    .post('/api/v2/user/exists', { uid: req.session.user.username }, {
      headers: { 'wl-domain': req.whiteLabel.domain },
    })
    .then((response) => {
      if (response.res.statusCode !== 200) {
        return next({
          error: 'There was an error on the login server',
          statusCode: response.statusCode,
        });
      }
      req.locals.populatedUser = response.body.user;
      next();
    });
};
