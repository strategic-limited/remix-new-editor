const FormData = require('form-data');
const axios = require('axios');

const settings = {
  endpointPath: 'https://slazzer.com/api/v1/remove_image_background',
  apiKey: '634ffb0d5d9341fdba0b873b979b1674',
};

const defaultImageSettings = {
  format: 'png',
  preview: 'true',
  bgColor: 'transparent',
};

const parsedData = {
  format: 'format',
  bgColor: 'bg_color_code',
  preview: 'preview',
};

const header = (formdata) => ({
  headers: {
    'Content-Type': `multipart/form-data; boundary=${formdata.getBoundary()}`,
    'API-KEY': settings.apiKey,
  },
});

const setFormData = (source, formdata, is64) => {
  if (source.image) {
    formdata.append(is64 ? 'source_image_base64' : 'source_image_url', source.image);
    Object.keys(parsedData).forEach(key => {
      const value = source[key];
      if (value) {
        formdata.append(parsedData[key], value);
      }
    });
  }
  return formdata;
};

module.exports.removeBackground = (req, res) => {
  const is64 = req.body.dataUri;

  const params = {
    ...defaultImageSettings,
    image: req.body.dataUri || req.body.srcUrl,
  };

  const formdata = new FormData();
  const urlEndpointObj = setFormData(params, formdata, is64);
  const endpointObject = axios.post(
    settings.endpointPath, urlEndpointObj, header(formdata),
  );
  //todo use request
  return endpointObject.then((response) => res.status(200).send(response.data))
    .catch((error) => {
      console.info(error);
      res.status(400).send(error.response.data);
    });
};
