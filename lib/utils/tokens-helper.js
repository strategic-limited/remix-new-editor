import {
  TOKEN_HELPER_CLASSES,
  OPEN_PERSONALIZATION_TAG,
  CLOSE_PERSONALIZATION_TAG,
} from '../constants/tokens';

export const prettyPrintTokens = (string) => {
  const tokenRegex = /{{(up \w*|d \w* ("[^{}]*"|'[^{}]*')|"\w*"|\w*)}}/gm;
  return string.replace(tokenRegex, (match) => {
    match = match.replace(/({{|}})/gm, '');
    let tokenName;
    if (match.split(' ').length > 1) {
      [, tokenName] = match.split(' ');
    } else {
      tokenName = match;
    }
    return tokenName;
  });
};

export const wrapTokens = (string) => {
  if (!string) {
    return '';
  }
  const tokenRegex = /{{(up \w*|d \w* ("[^{}]*"|'[^{}]*')|"\w*"|\w*)}}/gm;
  return string.replace(tokenRegex, (match) => {
    match = match.replace(/({{|}})/gm, '');
    let result = OPEN_PERSONALIZATION_TAG;
    if (match.split(' ').length > 1) {
      const [helper, tokenName, ...params] = match.split(' ');
      result += `<span class="${TOKEN_HELPER_CLASSES[helper]}" data-parameter="${encodeURIComponent(JSON.stringify(params.map(param => param.substr(1, param.length - 2))))}"/>`;
      result += tokenName;
    } else {
      result += '<span class="token-none" data-parameter=""/>';
      result += match;
    }
    result += CLOSE_PERSONALIZATION_TAG;
    return result;
  });
};

export const unwrapTokens = (string) => {
  if (!string) {
    return '';
  }
  const tokenRegexPattern = `${OPEN_PERSONALIZATION_TAG}(<span class="(token-default|token-uppercase|token-none)" data-parameter="([^="<>]*)"( style="[^="<>]*")?></span>)?([^{}="<>]*)${CLOSE_PERSONALIZATION_TAG}`;
  const smartTokenRegex = new RegExp(tokenRegexPattern, 'gm');
  return string.replace(smartTokenRegex, (match) => {
    // to reset regexp pointer, let's use new regexp instance
    const [, , helper, params, , token] = new RegExp(tokenRegexPattern, 'gm').exec(match);
    if (helper && helper !== 'token-none') {
      const [tokenHelper] = Object
        .entries(TOKEN_HELPER_CLASSES)
        .find(([, value]) => value === helper);
      const parsedParams = params && JSON.parse(decodeURIComponent(params)).map(elem => `"${elem}"`);
      return `{{${tokenHelper} ${token}${(parsedParams && parsedParams.length > 0) ? ` ${parsedParams.join(' ')}` : ''}}}`;
    } else {
      return `{{${token}}}`;
    }
  });
};
