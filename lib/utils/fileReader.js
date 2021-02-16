export const fileReader = file => new Promise((resolve) => {
  const reader = new FileReader();
  reader.readAsText(file, 'UTF-8');
  reader.onload = (event) => resolve(event.target.result);
});

export const copyPlaybackLink = (url) => {
  const tempNode = document.createElement('input');
  tempNode.value = url;
  document.body.appendChild(tempNode);
  tempNode.select();
  document.execCommand('copy');
  document.body.removeChild(tempNode);
};
