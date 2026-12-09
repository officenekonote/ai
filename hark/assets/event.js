const eventDetails = {
  startTime: '20:00〜22:00',
  format: 'オンライン（Google Meet）',
  formUrl: 'https://forms.gle/zjLwknyCjf4kQ77q8',
  profile: '',
};

const startTime = eventDetails.startTime.trim();
const format = eventDetails.format.trim();
const profile = eventDetails.profile.trim();

if (startTime) {
  document.querySelector('#event-start').textContent = startTime;
}

if (format) {
  document.querySelector('#event-format').textContent = format;
}

if (profile) {
  const bio = document.querySelector('#profile-bio');
  bio.textContent = profile;
  bio.hidden = false;
}

function getRegistrationUrl(value) {
  const address = value.trim();
  if (!address) return null;

  try {
    const url = new URL(address);
    const isShortLink = url.hostname === 'forms.gle' && /^\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
    const isFullLink = url.hostname === 'docs.google.com'
      && /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname);

    if (url.protocol === 'https:' && !url.username && !url.password && !url.port && (isShortLink || isFullLink)) {
      return url.href;
    }
  } catch {
    return null;
  }

  return null;
}

const registrationUrl = getRegistrationUrl(eventDetails.formUrl);
if (registrationUrl) {
  const formLink = document.querySelector('#form-link');
  formLink.href = registrationUrl;
  formLink.hidden = false;
  document.querySelector('#form-status').hidden = true;
}
