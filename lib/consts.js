const iframeStyling = `<!--- embed styling ---->
<style> 
  .iframe-container { position:relative; padding-bottom:56.25%; padding-top:30px; height:0; overflow:hidden; border:1px solid #ccc; }
  .iframe-container iframe,.iframe-container object,.iframe-container embed { position:absolute; top:0; left:0; width:100%; height:100%; }
</style>
<!--- End of embed styling ---->
`;
const embedScript = url => `<script>var vars={};var tempstring='';var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value){if(value){tempstring+=key+'='+value+'&';}});if (tempstring) { if (document.getElementById('vr-${url.split('/').reverse()[0]}')) {document.getElementById('vr-${url.split('/').reverse()[0]}').src='${url}?'+tempstring.slice(0, -1);} else {document.addEventListener('DOMContentLoaded',function() {document.getElementById('vr-${url.split('/').reverse()[0]}').src='${url}?'+tempstring.slice(0, -1);});}}</script>\n\n`;
const iframeTag = (url, width, height) => `<div class="iframe-container"><iframe id='vr-${url.split('/').reverse()[0]}' src='${url}' width='${width}' height='${height}' frameborder='0' allow="autoplay; fullscreen" mozallowfullscreen webkitallowfullscreen allowfullscreen></iframe></div>`;

export const STAGES = [
  { key: 'embed-engine', completionPercentage: (1 / 3.0) * 100 },
  { key: 'embed-location', completionPercentage: (2 / 3.0) * 100 },
  { key: 'service-provider', completionPercentage: 100 },
];

const duplicateCustomVars = (string, variable) => (
  string.split('&').map(keyPair => [keyPair.split('=')]).indexOf(variable) === -1
);

export const EMBED_LOCATIONS = [
  {
    key: 'default',
    label: 'Direct (Default Hosting)',
  },
  {
    key: 'leadpages',
    label: 'LeadPages',
    prompt: 'Copy and paste this embed code into your LeadPage',
    embedGenerator: (url, width, height) => `${embedScript(url)}${iframeStyling}${iframeTag(url, width, height)}`,
  },
  {
    key: 'wordpress',
    label: 'WordPress',
    prompt: 'Copy and paste this embed code into your WordPress',
    embedGenerator: (url, width, height) => `${iframeStyling}${iframeTag(url, width, height)}`,
  },
  {
    key: 'optimizepress',
    label: 'OptimizePress 2.0',
    prompt: 'Copy and paste this embed code into your Video Player OP 2.0 element',
    embedGenerator: (url, width, height) => `${embedScript(url)}${iframeStyling}${iframeTag(url, width, height)}`,
  },
  {
    key: 'other',
    label: 'Other',
    prompt: 'Copy & Paste this embed code inside the custom HTML element',
    embedGenerator: (url, width, height) => `${embedScript(url)}${iframeStyling}${iframeTag(url, width, height)}`,
  },
];

export const EMAIL_PROVIDERS = [
  {
    key: 'aweber',
    label: 'AWeber',
    image: '../../../../static/images/publisher/email-campaign/aweber_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        GEOCOUNTRY: 'geog_country',
        IMAGE: 'custom image',
      };
      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization] || personalization.toLowerCase();
        if (duplicateCustomVars(result, personalization)) {
          result = `${result + personalization}={!${tempvar}}&`;
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'mailchimp',
    label: 'MailChimp',
    image: '../../../../static/images/publisher/email-campaign/mailchimp_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        LASTNAME: 'LNAME',
        FIRSTNAME: 'FNAME',
        GEOCOUNTRY: 'Everywhere',
        IMAGE: 'IMAGE',
      };
      personalizations.forEach((personalization) => {
        const tempVar = lookup[personalization] || personalization;
        if (duplicateCustomVars(result, personalization)) {
          result = result + personalization + (result !== 'Everywhere' ? `=*|${tempVar}|*&` : `=${tempVar}&`);
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'interspire',
    label: 'Interspire',
    image: '../../../../static/images/publisher/email-campaign/interspire_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        LASTNAME: 'Last Name',
        FIRSTNAME: 'First Name',
        EMAIL: 'emailaddress',
        GEOCOUNTRY: 'Everywhere',
        IMAGE: 'image',
      };
      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization]
          || personalization.charAt(0).toUpperCase() + personalization.slice(1).toLowerCase();
        if (duplicateCustomVars(result, personalization)) {
          result = result + personalization + (tempvar !== 'Everywhere' ? `=%%${tempvar}%%&` : '=Everywhere&');
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'getresponse',
    label: 'GetResponse',
    image: '../../../../static/images/publisher/email-campaign/gr_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        GEOCOUNTRY: 'geo country',
      };
      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization] || personalization.toLowerCase();
        if (duplicateCustomVars(result, personalization)) {
          result = `${result + personalization}=[[${tempvar}]]&`;
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'infusionsoft',
    label: 'InfusionSoft',
    image: '../../../../static/images/publisher/email-campaign/infusionsoft_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        LASTNAME: 'Contact.LastName',
        FIRSTNAME: 'Contact.FirstName',
        EMAIL: 'Contact.Email',
        GEOCOUNTRY: 'Contact.Country',
        IMAGE: 'Contact.Image',
      };
      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization]
          || personalization.charAt(0).toUpperCase() + personalization.slice(1).toLowerCase();
        if (duplicateCustomVars(result, personalization)) {
          result = `${result + personalization}=~${tempvar}~&`;
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'sendlane',
    label: 'Sendlane',
    image: '../../../../static/images/publisher/email-campaign/sendlane_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        LASTNAME: 'VAR_LAST_NAME',
        FIRSTNAME: 'VAR_FIRST_NAME',
        EMAIL: 'VAR_EMAIL',
        GEOCOUNTRY: 'VAR_COUNTRY',
        IMAGE: 'VAR_IMAGE',
      };
      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization] || personalization.toUpperCase();
        if (duplicateCustomVars(result, personalization)) {
          result = `${result + personalization}=${tempvar}&`;
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'constantcontact',
    label: 'Constant Contact',
    image: '../../../../static/images/publisher/email-campaign/constantcontact_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        LASTNAME: '$Subscriber.Lastname',
        FIRSTNAME: '$Subscriber.Firstname',
        EMAIL: '$Subscriber.Email',
        GEOCOUNTRY: '$Subscriber.Country',
        IMAGE: '$Subscriber.Image',
      };
      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization] || `$Subscriber.${personalization.charAt(0).toUpperCase()}${personalization.toLowerCase().slice(1)}`;
        if (duplicateCustomVars(result, personalization)) {
          result = `${result + personalization}={!${tempvar}}&`;
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'sendreach',
    label: 'SendReach',
    image: '../../../../static/images/publisher/email-campaign/sendreach_hover.png',
    paramsBuilder: (personalizations) => {
      const lookup = {
        LASTNAME: 'LNAME',
        FIRSTNAME: 'FNAME',
        EMAIL: 'EMAIL',
        GEOCITY: 'CITY',
        GEOCOUNTRY: 'COUNTRY',
        GEOSTATE: 'STATE',
        GENDER: 'GENDER',
      };

      let result = '';

      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization] || personalization;
        if (duplicateCustomVars(result, personalization)) {
          result = `${result + personalization}=[${tempvar}]&`;
        }
      });
      return result.slice(0, -1);
    },
  },
  {
    key: 'custom',
    label: 'Custom',
    image: '../../../../static/images/publisher/email-campaign/custom_hover.png',
    paramsBuilder: (personalizations) => {
      let result = '';
      const lookup = {
        LASTNAME: 'lastname_token',
        FIRSTNAME: 'firstname_token',
        EMAIL: 'email_token',
        GEOCOUNTRY: 'country_token',
        IMAGE: 'image_token',
      };
      personalizations.forEach((personalization) => {
        const tempvar = lookup[personalization] || `${personalization.toLowerCase()}_token`;
        if (duplicateCustomVars(result, personalization)) {
          result = `${result + personalization}=${tempvar}&`;
        }
      });
      return result.slice(0, -1);
    },
  },
];

