'use strict';

const endpoint = 'http://localhost:8080/echo';
const form = document.getElementById('http-form');
const status = document.getElementById('status');
const responseOutput = document.getElementById('response');
const submitButton = form.querySelector('button[type="submit"]');
const xhr = new XMLHttpRequest();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = 'Enviando..';
  responseOutput.textContent = '';
  submitButton.disabled = true;

  try {
    const response = await postWithXmlHttpRequest(new FormData(form));
    status.textContent = `HTTP ${response.status}${response.status >= 200 && response.status < 300 ? ' · OK' : ' · Error'}`;
    responseOutput.textContent = response.body;
  } catch (error) {
    status.textContent = 'Bad';
    responseOutput.textContent = error instanceof Error ? error.message : String(error);
  } finally {
    submitButton.disabled = false;
  }
});

function postWithXmlHttpRequest(data) {
  return new Promise((resolve, reject) => {
    xhr.open('POST', endpoint, true);
    xhr.onload = () => resolve({ status: xhr.status, body: xhr.responseText });
    xhr.onerror = () => reject(new Error('Error'));
    xhr.ontimeout = () => reject(new Error('Timeout'));
    xhr.send(data);
  });
}
