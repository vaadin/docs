// A banner on every Vaadin 8 docs page that says the reader is on an old
// version and offers email alerts about new Vaadin 8 security fixes. It's
// placed at the top of the article column, above the breadcrumbs.
//
// The article is rendered and hydrated by the docs app (React), and replaced on
// every client-side page navigation, so the banner can't be part of the page
// markup. Instead, it's added to the article once React has hydrated it, and
// again whenever the article is replaced.

const SIGNUP_URL =
  'https://api.hsforms.com/submissions/v3/integration/submit/1840687/969cc021-0410-4622-88da-e1366b19ef94';
const SUBSCRIPTION_TYPE_ID = 922129;
const OFFER_SOURCE = 'Get Security Alerts';
const VERSION_FIELD = 'what_version_of_vaadin_are_you_using_';
const VERSION = 'Vaadin 8';
const PRIVACY_POLICY_URL = 'https://vaadin.com/privacy-policy';
// Recorded with the consent in HubSpot
const CONSENT_TEXT =
  "You'll receive security emails and may unsubscribe at any time. More in our Privacy Policy.";

const LATEST_DOCS_PATH = '/docs/latest/';
const UPGRADE_OPTIONS_URL = 'https://vaadin.com/vaadin-8#options';
const EXTENDED_MAINTENANCE_URL = 'https://vaadin.com/vaadin-8-extended-maintenance-releases';
// The tutorial is read by people new to Vaadin, so it points to getting started instead
const TUTORIAL_SLUG = 'framework/tutorial';
const GETTING_STARTED_PATH = '/docs/latest/getting-started';

const DISMISSED_KEY = 'v8sa_dismissed';
const DONE_KEY = 'v8sa_done';
const DISMISS_DURATION = 30 * 24 * 60 * 60 * 1000;

const TRACKING_LABEL = 'docs-v8';

// On the dev server, the signup is simulated, so testing doesn't create HubSpot
// contacts: it succeeds after a second, or fails when the email address starts
// with "fail"
const simulate = import.meta.env.DEV;

const TAG_NAME = 'docs-v8-security-alerts';
const HIDDEN_CLASS = 'v8sa-hidden';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

function track(event: string) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, event_label: TRACKING_LABEL });
}

function readStorage(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable, for example when blocked by the browser.
    // The banner then shows again after a full page load.
  }
}

// Also kept in memory, so the banner stays hidden during client-side
// navigation when storage is unavailable
let hiddenForSession = false;

function isHidden() {
  if (hiddenForSession || readStorage(DONE_KEY)) {
    return true;
  }
  const dismissed = Number(readStorage(DISMISSED_KEY));
  return dismissed > 0 && Date.now() - dismissed < DISMISS_DURATION;
}

// The path of the page relative to the root of the Vaadin 8 docs, for example
// "framework/tutorial", or null for pages outside of them
function currentSlug() {
  const base = import.meta.env.BASE_URL.replace(/\/*$/, '/');
  const path = location.pathname.replace(/\/*$/, '/');
  if (!path.startsWith(base)) {
    return null;
  }
  return path.slice(base.length).replace(/\/$/, '');
}

// Resolves to the same page in the latest docs, if there is one, or to the
// root of the latest docs
async function latestDocsUrl(slug: string) {
  if (slug && location.hostname === 'vaadin.com') {
    const url = LATEST_DOCS_PATH + slug;
    try {
      const response = await fetch(url, { method: 'HEAD' });
      // A redirect could lead to an unrelated page
      if (response.ok && !response.redirected) {
        return url;
      }
    } catch {
      // Use the root of the latest docs
    }
  }
  return LATEST_DOCS_PATH;
}

function getCookie(name: string) {
  const prefix = `${name}=`;
  const cookie = document.cookie.split('; ').find((c) => c.startsWith(prefix));
  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : undefined;
}

function sendSignup(email: string, includeVersion: boolean) {
  const fields = [
    { objectTypeId: '0-1', name: 'email', value: email },
    { objectTypeId: '0-1', name: 'first_offer_source', value: OFFER_SOURCE },
  ];
  if (includeVersion) {
    fields.push({ objectTypeId: '0-1', name: VERSION_FIELD, value: VERSION });
  }
  return fetch(SIGNUP_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields,
      context: {
        hutk: getCookie('hubspotutk'),
        pageUri: location.href,
        pageName: document.title,
      },
      legalConsentOptions: {
        legitimateInterest: {
          value: true,
          subscriptionTypeId: SUBSCRIPTION_TYPE_ID,
          legalBasis: 'LEAD',
          text: CONSENT_TEXT,
        },
      },
    }),
  });
}

async function signup(email: string) {
  if (simulate) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return new Response(null, { status: email.startsWith('fail') ? 500 : 200 });
  }
  const response = await sendSignup(email, true);
  // The version field may be rejected, for example if its options change in
  // HubSpot. The signup is more important than the version, so it's sent again
  // without it.
  if (response.status === 400) {
    return sendSignup(email, false);
  }
  return response;
}

const clockIcon = `
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>`;

const closeIcon = `
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>`;

class SecurityAlertsBanner extends HTMLElement {
  private initialized = false;
  private visibilityObserver?: IntersectionObserver;

  connectedCallback() {
    if (this.initialized) {
      return;
    }
    this.initialized = true;
    this.render();
    this.observeVisibility();
  }

  disconnectedCallback() {
    this.visibilityObserver?.disconnect();
  }

  private render() {
    const slug = currentSlug() ?? '';
    const isTutorial = slug === TUTORIAL_SLUG;
    const latestLinkText = isTutorial
      ? 'New to Vaadin? Start with Vaadin 25'
      : 'Read the Vaadin 25 docs';

    this.innerHTML = `
      <section class="v8sa" aria-labelledby="v8sa-headline" data-pagefind-ignore="all">
        <span class="v8sa-icon">${clockIcon}</span>
        <div class="v8sa-content">
          <p id="v8sa-headline" class="v8sa-headline">
            You're reading the Vaadin 8 docs. The latest version is Vaadin 25.
          </p>
          <div class="v8sa-signup">
            <p class="v8sa-body">
              Staying on 8 for now? Free maintenance ended in 2022, so 8.14.3 no longer gets
              patches. Get an email when a new CVE or security fix is announced for Vaadin 8.
            </p>
            <form class="v8sa-form">
              <label for="v8sa-email" class="sr-only">Work email</label>
              <input id="v8sa-email" type="email" name="email" required autocomplete="email"
                placeholder="you@company.com" />
              <button type="submit">Get security alerts</button>
            </form>
            <p class="v8sa-error" role="alert"></p>
            <p class="v8sa-small">
              Security emails only. Unsubscribe any time.
              <a href="${PRIVACY_POLICY_URL}" target="_blank" rel="noopener">Privacy Policy</a>
            </p>
          </div>
          <p class="v8sa-success" role="status"></p>
          <ul class="v8sa-links">
            <li><a href="${UPGRADE_OPTIONS_URL}" data-astro-reload>Upgrade options: 8 → 25</a></li>
            <li><a href="${EXTENDED_MAINTENANCE_URL}" data-astro-reload>Extended Maintenance for 8.x</a></li>
            <li><a class="v8sa-latest" href="${isTutorial ? GETTING_STARTED_PATH : LATEST_DOCS_PATH}"
              data-astro-reload>${latestLinkText}</a></li>
          </ul>
        </div>
        <button type="button" class="v8sa-close" aria-label="Hide for 30 days" title="Hide for 30 days">
          ${closeIcon}
        </button>
      </section>
    `;

    this.querySelector('form')!.addEventListener('submit', (e) => this.submit(e));
    this.querySelector('.v8sa-close')!.addEventListener('click', () => this.dismiss());

    if (!isTutorial) {
      latestDocsUrl(slug).then((url) => {
        this.querySelector<HTMLAnchorElement>('.v8sa-latest')!.href = url;
      });
    }
  }

  // Tracks the banner being seen, once per page
  private observeVisibility() {
    this.visibilityObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          this.visibilityObserver?.disconnect();
          track('vcom-security-alerts-view');
        }
      },
      { threshold: 0.5 }
    );
    this.visibilityObserver.observe(this.querySelector('.v8sa')!);
  }

  private dismiss() {
    hiddenForSession = true;
    writeStorage(DISMISSED_KEY, String(Date.now()));
    track('vcom-security-alerts-dismiss');
    this.remove();
  }

  private async submit(e: SubmitEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const input = form.querySelector('input')!;
    const button = form.querySelector('button')!;
    const error = this.querySelector('.v8sa-error')!;
    if (button.disabled) {
      return;
    }

    const email = input.value.trim();
    button.disabled = true;
    input.readOnly = true;
    error.textContent = '';
    try {
      const response = await signup(email);
      if (!response.ok) {
        throw new Error(`Signup failed with status ${response.status}`);
      }
      hiddenForSession = true;
      writeStorage(DONE_KEY, '1');
      track('vcom-security-alerts-signup');
      this.querySelector('.v8sa-signup')!.remove();
      this.querySelector('.v8sa-success')!.textContent =
        `You're on the list. We'll email ${email} when a new CVE or security fix is announced for Vaadin 8.`;
    } catch (err) {
      console.error(err);
      error.textContent = "We couldn't sign you up. Try again in a moment.";
      button.disabled = false;
      input.readOnly = false;
    }
  }
}

customElements.define(TAG_NAME, SecurityAlertsBanner);

// React marks the elements it has hydrated with a "__reactFiber$..." property.
// The article gets it when its whole content has been hydrated.
function isHydrated(article: Element) {
  return Object.keys(article).some((key) => key.startsWith('__reactFiber$'));
}

// If hydration can't be detected, for example because React changes how it
// marks hydrated elements, the banner is added anyway after this time
const HYDRATION_TIMEOUT = 3000;
let waitingFor: Element | undefined;
let waitingSince = 0;
let retryTimeout: number | undefined;

// Adds the banner to the top of the article, or removes it when it shouldn't
// show. Waits until the article has been hydrated, as changing the article
// before that makes React's hydration fail.
function updateBanner() {
  clearTimeout(retryTimeout);
  const article = document.querySelector('article.ArticleLayout');
  const banner = document.querySelector(TAG_NAME);
  const hidden = isHidden();
  const show = !!article && currentSlug() !== null && !hidden;

  // The one-line End of Life notice in the site header (the banner in the
  // front matter of the docs home page) only shows while this banner is hidden
  document.documentElement.classList.toggle(HIDDEN_CLASS, hidden && !banner);

  if (!show || !article) {
    // A banner that was just used to sign up stays to show the confirmation
    if (banner && !banner.querySelector('.v8sa-success:not(:empty)')) {
      banner.remove();
    }
    return;
  }

  if (banner && banner.parentElement === article) {
    return;
  }

  // The article stays the same element while it's hydrated, and is replaced
  // on navigation, so the wait starts again for every new article
  if (!isHydrated(article)) {
    if (waitingFor !== article) {
      waitingFor = article;
      waitingSince = Date.now();
    }
    if (Date.now() - waitingSince < HYDRATION_TIMEOUT) {
      // Hydration doesn't change the DOM, so it's checked again after a while
      retryTimeout = window.setTimeout(updateBanner, 50);
      return;
    }
  }

  banner?.remove();
  article.prepend(document.createElement(TAG_NAME));
}

// Client-side navigation replaces the article, so the banner is updated on
// any DOM change. Only checks the current state, so it's cheap.
let updateScheduled = false;
new MutationObserver(() => {
  if (!updateScheduled) {
    updateScheduled = true;
    requestAnimationFrame(() => {
      updateScheduled = false;
      updateBanner();
    });
  }
}).observe(document.documentElement, { childList: true, subtree: true });

updateBanner();
