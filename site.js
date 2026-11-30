'use strict';

// Contact address supplied by Miguel. The visitor sends the draft in their email app.
const SITE_CONFIG = Object.freeze({ contactEmail: 'carlomiguelyamio@gmail.com' });

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navigationItems = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];

function closeMenu() {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  navLinks.classList.remove('open');
}
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navLinks.classList.toggle('open', open);
});
navigationItems.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!event.target.closest('.nav-shell')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 801px)').addEventListener('change', closeMenu);

// Scroll-spy: highlights the section currently beneath the floating header.
let scrollScheduled = false;
function updateActiveSection() {
  let active = sections[0].id;
  const marker = window.innerHeight * 0.3;
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= marker) active = section.id;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) active = 'contact';
  navigationItems.forEach(link => {
    const isActive = link.hash === '#' + active;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  scrollScheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scrollScheduled) {
    scrollScheduled = true;
    requestAnimationFrame(updateActiveSection);
  }
}, { passive: true });
window.addEventListener('resize', updateActiveSection);
updateActiveSection();

// Content stays visible without JavaScript or with reduced-motion preferences.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.09 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}

// Accessible tab controls, including arrow keys, Home, and End.
const tabs = [...document.querySelectorAll('[role="tab"]')];
function activateTab(tab) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.dataset.tab).hidden = !selected;
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    activateTab(tabs[next]);
    tabs[next].focus();
  });
});

const projectConcepts = {
  portfolio: {
    title: 'Personal Portfolio',
    description: 'A concept for a personal website that puts personality first: expressive typography, a soft purple palette, accessible navigation, and a responsive layout. This exploration imagines a digital home for my learning journey and future work.',
    tags: ['HTML', 'CSS', 'Responsive design'],
    note: 'This is an illustrative concept, not a completed independent project. The preview demonstrates a possible design direction; there is no external live project or repository linked.'
  },
  dashboard: {
    title: 'Student Dashboard',
    description: 'A UI concept for a gentler approach to student organization. The idea brings tasks, schedules, and small daily goals into one clear, welcoming interface — with a focus on visual hierarchy and reducing clutter.',
    tags: ['UI/UX', 'Interface design', 'Student experience'],
    note: 'This is a static design exploration, not a functional dashboard or a completed academic project. The sample tasks and values in its preview are illustrative.'
  }
};
const projectDialog = document.getElementById('project-dialog');
const messageDialog = document.getElementById('message-dialog');
let lastDialogTrigger = null;
function openDialog(dialog, trigger) {
  lastDialogTrigger = trigger;
  dialog.showModal();
  document.body.classList.add('modal-open');
}
[projectDialog, messageDialog].forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    lastDialogTrigger?.focus({ preventScroll: true });
  });
});
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projectConcepts[button.dataset.project];
    document.getElementById('dialog-title').textContent = project.title;
    document.getElementById('dialog-description').textContent = project.description;
    document.getElementById('dialog-note').textContent = project.note;
    const tags = document.getElementById('dialog-tags');
    tags.replaceChildren(...project.tags.map(text => {
      const tag = document.createElement('span');
      tag.textContent = text;
      return tag;
    }));
    openDialog(projectDialog, button);
  });
});
document.getElementById('dialog-contact').addEventListener('click', () => projectDialog.close());

// Validate input, then prepare a real mail draft or an honestly labeled local draft.
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const formNote = document.querySelector('.form-note');
let currentDraft = '';
if (SITE_CONFIG.contactEmail) formNote.textContent = 'Opens your email app with a draft. Review it there before sending.';
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const email = String(data.get('email')).trim();
  const message = String(data.get('message')).trim();
  if (!name || !message) {
    formStatus.textContent = 'Please enter your name and a message, not just spaces.';
    document.getElementById(!name ? 'name' : 'message').focus();
    return;
  }
  currentDraft = `Hello Miguel,\n\n${message}\n\nFrom: ${name}\nReply to: ${email}`;
  if (SITE_CONFIG.contactEmail) {
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(currentDraft);
    window.location.href = `mailto:${encodeURIComponent(SITE_CONFIG.contactEmail)}?subject=${subject}&body=${body}`;
    formStatus.textContent = 'Email draft prepared. If your email app opens, review and send it there. Nothing has been sent by this website.';
  } else {
    document.getElementById('message-preview').textContent = currentDraft;
    document.getElementById('draft-status').textContent = '';
    formStatus.textContent = 'Draft prepared. Your message has not been sent.';
    openDialog(messageDialog, form.querySelector('[type="submit"]'));
  }
});
document.getElementById('copy-message').addEventListener('click', async () => {
  const status = document.getElementById('draft-status');
  try {
    await navigator.clipboard.writeText(currentDraft);
    status.textContent = 'Copied! Your draft is ready to paste.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('message-preview'));
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Clipboard access is unavailable. The draft is selected — press Ctrl+C (or Command+C), or use Download draft.';
  }
});
document.getElementById('download-message').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([currentDraft], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'message-to-carlos.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.getElementById('draft-status').textContent = 'Draft download requested. Nothing has been sent.';
});
document.getElementById('year').textContent = String(new Date().getFullYear());

// Theme choice is remembered locally, with an accessible label for the next action.
const themeToggle = document.getElementById('theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let explicitThemeChoice = false;
try { explicitThemeChoice = ['light', 'dark'].includes(localStorage.getItem('yami-portfolio-theme')); } catch { /* Storage is optional. */ }
function applyTheme(theme, remember = false) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  themeToggle.setAttribute('aria-label', label);
  themeToggle.setAttribute('title', label);
  themeToggle.setAttribute('aria-pressed', String(dark));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1c1429' : '#4B267A');
  if (remember) {
    explicitThemeChoice = true;
    try { localStorage.setItem('yami-portfolio-theme', theme); } catch { /* Still switch for this visit. */ }
  }
}
applyTheme(document.documentElement.dataset.theme || 'light');
themeToggle.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true));
systemTheme.addEventListener('change', event => {
  if (!explicitThemeChoice) applyTheme(event.matches ? 'dark' : 'light');
});

// The floating shortcut is shown only after the visitor has scrolled down.
const floatingBackTop = document.getElementById('floating-back-top');
function updateBackTop() {
  const visible = window.scrollY > 550;
  floatingBackTop.classList.toggle('is-visible', visible);
  floatingBackTop.toggleAttribute('inert', !visible);
  floatingBackTop.tabIndex = visible ? 0 : -1;
}
let backTopScheduled = false;
window.addEventListener('scroll', () => {
  if (!backTopScheduled) {
    backTopScheduled = true;
    requestAnimationFrame(() => { updateBackTop(); backTopScheduled = false; });
  }
}, { passive: true });
updateBackTop();
floatingBackTop.addEventListener('click', event => {
  event.preventDefault();
  history.replaceState(null, '', '#home');
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  // Preserve keyboard focus when the shortcut hides after returning to the top.
  const heading = document.getElementById('hero-title');
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
});

// If reduced motion is enabled during a visit, no content stays hidden.
window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', event => {
  if (event.matches) {
    document.documentElement.classList.remove('motion-ready');
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
  }
});
