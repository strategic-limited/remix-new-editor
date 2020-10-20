const AWS = require('aws-sdk');

const Polly = new AWS.Polly({
  signatureVersion: 'v4',
  region: 'us-east-1',
});

// if (!AWS.config.accessKeyId || !AWS.config.secretAccessKey) {
//   // AWS.config.update({ accessKeyId: key, secretAccessKey: secret });
// }

module.exports.getVoice = (req, res, next) => {
  if (!req.body.text) {
    return res.json(400, {
      error: 'invalid_text',
      message: 'Text is required field',
    });
  }

  if (!req.body.voice) {
    return res.json(400, {
      error: 'invalid_text',
      message: 'Voice is required field',
    });
  }

  const { engine, text, voice, language } = req.body.text;

  const params = {
    Engine: engine || 'standart',
    OutputFormat: 'mp3',
    Text: text,
    VoiceId: voice,
    SampleRate: '16000',
    TextType: 'text',
    LanguageCode: language || 'en-US',
  };

  Polly.synthesizeSpeech(params, (err, data) => {
    if (err) {
      console.log(err, err.stack);
    } else {
      console.log(data);
      console.log(data.AudioStream);
      if (data.AudioStream instanceof Buffer) {
        res.status(200).send(data);
      }
    }
  });
};
