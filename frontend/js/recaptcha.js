const RECAPTCHA_SITE_KEY = "6LfuBDYsAAAAAEEJJeXeNCy-j4T1zVQvx7C1uvaL";

function getRecaptchaToken(action) {
  return new Promise((resolve, reject) => {
    if (!window.grecaptcha) {
      reject("reCAPTCHA not loaded");
      return;
    }

    grecaptcha.ready(() => {
      grecaptcha.execute(RECAPTCHA_SITE_KEY, { action })
        .then(token => resolve(token))
        .catch(err => reject(err));
    });
  });
}