;(() => {
  function initPrivacy() {
    const booking = document.querySelector('.plm-page--spotkania-autorskie .booking form');
    const consent = document.querySelector('form.kt-contact-native .psgdpr_consent_message p');
    if (!booking && !consent) return;

    const url = document.querySelector('footer a[href*="/8-polityka-prywatnosci"]')?.href
      || '/plomyczek/strona/8-polityka-prywatnosci';
    function policyLink(text) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = text;
      link.target = '_blank';
      link.rel = 'noopener';
      link.style.cssText = 'color:#334932;text-decoration:underline;text-underline-offset:3px;font-weight:600';
      return link;
    }

    const submit = booking?.querySelector('button[type="submit"]');
    if (submit && !booking.querySelector('.plm-booking-privacy')) {
      const note = document.createElement('p');
      note.className = 'plm-booking-privacy';
      note.style.cssText = 'grid-column:1/-1;font-size:14px;line-height:1.55;margin:0 0 16px;color:#334932';
      note.append('Dane z formularza wykorzystamy, aby odpowiedzieć na zgłoszenie i ustalić szczegóły spotkania autorskiego. Więcej informacji o przetwarzaniu danych znajdziesz w ',
        policyLink('Polityce prywatności'), '.');
      submit.before(note);
    }

    if (consent && !consent.querySelector('a')) {
      const match = /Polityką\s+prywatności/i.exec(consent.textContent);
      if (!match) return;
      const link = policyLink(match[0]);
      link.addEventListener('click', event => event.stopPropagation());
      consent.replaceChildren(match.input.slice(0, match.index), link,
        match.input.slice(match.index + match[0].length));
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPrivacy, { once: true });
  else initPrivacy();
})();
