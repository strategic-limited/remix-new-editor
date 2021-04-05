const Webmaker = require('webmaker-auth');
const Bb = require('bluebird');
const request = Bb.promisify(require('request'));

const {
  loginServer: {
    url: loginURL,
    urlWithAuth: authLoginURL,
  },
  appHostname: loginHost,
  secret: secretKey,
  forceSsl: forceSSL,
  cookieDomain: domain,
} = require('../../config/config');

const webmakerAuth = new Webmaker({
  loginURL, loginHost, authLoginURL, secretKey, forceSSL, domain,
});

module.exports = (req, res) => {
  const loginUrl = webmakerAuth.getAuthLoginUrl(req);
  try {
    return request({
      method: 'PUT',
      url: `${loginUrl}/user/${req.session.user.email}`,
      json: req.body,
    }).then((data) => {
      if (data.statusCode === 200) {
        return res.status(200).send(data);
      } else {
        return res.status(400, {
          error: 'Error fetching data',
          code: data.statusCode,
        });
      }
    });
  } catch (e) {
    console.error(e);
    throw e;
  }
};
