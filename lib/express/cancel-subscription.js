const Bb = require('bluebird');
const request = Bb.promisify(require('request'));

module.exports = (req, res) => (
  request({
    method: 'POST',
    url: `${req.authUrl}/user/request-cancel`,
    json: req.body,
  }).then((data) => {
    if (data.statusCode === 200) {
      return res.status(200).send(data);
    } else {
      return res.status(400, {
        error: 'Error cancelling billing',
        code: data.statusCode,
      });
    }
  }).catch((e) => console.error(e))
);
