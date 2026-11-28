const serverUrl = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getData = async () => {
  const response = await fetch(`${serverUrl}/data`);

  if (!response.ok) {
    throw new Error(`Не удалось загрузить фотографии: ${response.status}`);
  }

  return response.json();
};

const sendData = async (formData) => {
  const response = await fetch(serverUrl, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Не удалось отправить фотографию: ${response.status}`);
  }
};

export { getData, sendData };
