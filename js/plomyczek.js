/* Płomyczek – obsługa formularzy sekcji.
 * Formularze z atrybutem data-plm-contact="<id działu>" wysyłają zgłoszenie przez
 * natywny moduł kontaktowy PrestaShop (zapis w Obsłudze klienta + mail do działu).
 * Formularze tylko z data-plm-mailto="<adres>" otwierają wiadomość w programie pocztowym.
 * W razie problemu zawsze jest awaryjne otwarcie wiadomości (mailto).
 *
 * Dodatkowo dostosowuje formularz do projektu: placeholdery w polach,
 * wymagana zgoda na regulamin, etykieta przycisku „Wyślij zgłoszenie”,
 * usunięcie pomocniczej notki o programie pocztowym.
 */
(() => {
  'use strict';

  const initAuditReviewLayout = () => {
    const excerpts = {
      'Mama Frania': ['„Franio słuchał z ogromnym zainteresowaniem”', 'Książki o smoku Płomyczku bardzo mi się podobały! Franio słuchał z ogromnym zainteresowaniem.', 'Mama Frania', 'rodzic'],
      'Tata Wiktorka': ['„Łzy płynęły nam po twarzy”', 'Chciałbym serdecznie podziękować Pani za serię o Płomyczku. Kiedy po raz pierwszy ją czytaliśmy, łzy płynęły nam po twarzy…', 'Tata Wiktorka', 'rodzic'],
      'Nauczycielki i dzieci z Przedszkola nr 8': ['„Zawsze wyczekiwanym gościem”', 'Pani Wiola jest częstym i zawsze wyczekiwanym gościem w Przedszkolu nr 8 „Zielony Ogród”. Każde spotkanie z Nią to wyjątkowe wydarzenie…', 'Nauczycielki i dzieci', 'Przedszkole nr 8']
    };
    document.querySelectorAll('.plm-page--opinie section.reviews#opinions-list').forEach((section) => {
      section.classList.add('plm-reviews-audit');
      const wrap = section.querySelector(':scope > .wrap');
      const grid = wrap && wrap.querySelector(':scope > .review-grid');
      if (!grid) return;
      if (!wrap.querySelector(':scope > h2')) {
        const title = document.createElement('h2');
        title.textContent = 'Co mówią czytelnicy';
        grid.before(title);
      }
      grid.querySelectorAll(':scope > .review').forEach((card) => {
        if (card.querySelector('.opinion-highlight')) return;
        const person = card.querySelector('.opinion-person');
        const name = person && person.textContent.trim();
        const copy = excerpts[name];
        const opening = card.querySelector('.opening');
        const summary = card.querySelector('summary');
        if (!copy || !opening || !summary) return;
        const highlight = document.createElement('blockquote');
        highlight.className = 'opinion-highlight';
        highlight.textContent = copy[0];
        const preview = document.createElement('p');
        preview.className = 'opinion-preview';
        preview.textContent = copy[1];
        opening.replaceWith(highlight, preview);
        const author = document.createElement('span');
        author.className = 'opinion-person';
        const authorName = document.createElement('strong');
        authorName.textContent = copy[2];
        const role = document.createElement('span');
        role.className = 'opinion-role';
        role.textContent = copy[3];
        author.append(authorName, role);
        person.remove();
        summary.prepend(author);
        const words = card.querySelector(':scope > .opinion-words');
        if (words) words.replaceWith(...Array.from(words.childNodes));
        if (card.dataset.category?.includes('teachers')) card.querySelector('.opinion-category').textContent = 'Przedszkole';
      });
    });
  };

  const initOpinionToggles = () => {
    initAuditReviewLayout();
    document.querySelectorAll('.plm-page--spotkania-autorskie .opinion-card').forEach(card => {
      if (card.querySelector('.opinion-highlight')) return;
      const quote = card.querySelector(':scope > blockquote');
      if (!quote) return;
      const preview = document.createElement('p');
      preview.className = 'opinion-preview';
      preview.textContent = quote.textContent;
      quote.className = 'opinion-highlight';
      quote.style.removeProperty('font');
      quote.style.removeProperty('font-family');
      quote.style.removeProperty('font-size');
      quote.style.removeProperty('line-height');
      quote.style.removeProperty('color');
      quote.textContent = '„Zawsze wyczekiwanym gościem”';
      quote.after(preview);
      card.querySelector('.quote-mark')?.remove();
    });
    document.querySelectorAll('.plm-page--opinie .review details, .plm-page--spotkania-autorskie .opinion-card details').forEach((details) => {
      if (details.classList.contains('plm-opinion-details')) return;
      const summary = details.querySelector(':scope > summary');
      if (!summary) return;
      let content = details.querySelector(':scope > .full-opinion');
      if (!content) {
        content = document.createElement('div');
        content.className = 'full-opinion';
        Array.from(details.childNodes).filter((node) => node !== summary).forEach((node) => content.append(node));
        details.append(content);
      }
      const closed = document.createElement('span');
      closed.className = 'closed-label';
      closed.textContent = details.closest('.plm-reviews-audit') ? 'Czytaj całość' : 'Rozwiń opinię';
      const opened = document.createElement('span');
      opened.className = 'open-label';
      opened.textContent = 'Zwiń opinię';
      const arrow = document.createElement('span');
      arrow.className = 'expand-sign';
      arrow.setAttribute('aria-hidden', 'true');
      const control = document.createElement('span');
      control.className = 'plm-opinion-control';
      control.append(closed, opened, arrow);
      const author = summary.querySelector('.opinion-person');
      summary.replaceChildren(...(author ? [author, control] : [control]));
      details.classList.add('plm-opinion-details');
      let expanded = details.open;
      let animation = null;
      details.dataset.plmExpanded = String(expanded);
      summary.addEventListener('click', (event) => {
        event.preventDefault();
        const height = details.open ? content.getBoundingClientRect().height : 0;
        if (animation) animation.cancel();
        // Keep the footer in place while the flex card grows.
        if (!expanded && !details.style.marginTop && details.closest('.plm-reviews-audit')) {
          details.style.marginTop = getComputedStyle(details).marginTop;
        }
        expanded = !expanded;
        details.dataset.plmExpanded = String(expanded);
        if (!content.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          animation = null;
          details.open = expanded;
          content.style.removeProperty('overflow');
          if (!expanded) details.style.removeProperty('margin-top');
          return;
        }
        details.open = true;
        content.style.overflow = 'hidden';
        animation = content.animate([
          { height: height + 'px', opacity: height ? 1 : 0 },
          { height: (expanded ? content.scrollHeight : 0) + 'px', opacity: expanded ? 1 : 0 }
        ], { duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)' });
        animation.onfinish = () => {
          details.open = expanded;
          animation = null;
          content.style.removeProperty('overflow');
          if (!expanded) details.style.removeProperty('margin-top');
        };
      });
      details.addEventListener('toggle', () => {
        if (animation) return;
        expanded = details.open;
        details.dataset.plmExpanded = String(expanded);
      });
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOpinionToggles, { once: true });
  } else {
    initOpinionToggles();
  }

  const initEditorialCorrections = () => {
    document.querySelectorAll('.plm-page--czytamy-plomyczka .enroll h2.center').forEach((heading) => {
      heading.textContent = 'Dołącz do akcji #czytamyPłomyczka';
    });
    document.querySelectorAll('.plm-page--czytamy-plomyczka .action-gallery').forEach((section) => {
      if (section.dataset.plmInvitation) return;
      section.dataset.plmInvitation = 'true';
      const wrap = section.querySelector('.wrap');
      if (!wrap) return;
      const heading = document.createElement('h2');
      heading.textContent = 'Pokażcie, jak czytacie Płomyczka';
      const text = document.createElement('p');
      text.textContent = 'Czytacie w domu, przedszkolu, szkole lub bibliotece? Podzielcie się relacją ze wspólnego czytania w mediach społecznościowych i oznaczcie ją hashtagiem:';
      const hashtag = document.createElement('p');
      hashtag.className = 'plm-share-hashtag';
      hashtag.textContent = '#czytamyPłomyczka';
      wrap.replaceChildren(heading, text, hashtag);
    });
    document.querySelectorAll('.plm-page p').forEach((paragraph) => {
      const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest('script, style')) continue;
        node.textContent = node.textContent.replace(/Płomyczku,a/g, 'Płomyczku, a');
      }
    });
    document.querySelectorAll('form.kt-news').forEach((form, index) => {
      const field = form.querySelector('input[name="email"]');
      if (!field) return;
      field.required = true;
      field.autocomplete = 'email';
      field.placeholder = 'np. ania@poczta.pl';
      if (!field.id) field.id = 'plm-contact-newsletter-email-' + index;
      if (!field.labels.length) {
        const label = document.createElement('label');
        label.className = 'plm-newsletter-label';
        label.htmlFor = field.id;
        label.textContent = 'Adres e-mail';
        field.before(label);
      }
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEditorialCorrections, { once: true });
  } else {
    initEditorialCorrections();
  }

  const fireIconUrl = document.currentScript?.src
    ? new URL('../icons/fire_1.svg', document.currentScript.src).href
    : null;
  const initDecorativeFlames = () => {
    document.querySelectorAll('.plm-page li, #content .checks li').forEach((item) => {
      const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) {
        if (walker.currentNode.textContent.includes('\u{1F525}') &&
            !walker.currentNode.parentElement.closest('script, style, button, a')) nodes.push(walker.currentNode);
      }
      if (!fireIconUrl) return;
      nodes.forEach((node) => {
        const parts = node.textContent.split(/\u{1F525}\uFE0F?/u);
        const fragment = document.createDocumentFragment();
        parts.forEach((part, index) => {
          if (index) {
            const icon = document.createElement('img');
            icon.src = fireIconUrl;
            icon.className = 'plm-fire';
            icon.alt = '';
            icon.setAttribute('aria-hidden', 'true');
            fragment.append(icon);
          }
          fragment.append(document.createTextNode(part));
        });
        node.replaceWith(fragment);
      });
    });
    document.querySelectorAll('.plm-page .fire-bullet, .plm-page .plm-fire').forEach((icon) => {
      icon.setAttribute('aria-hidden', 'true');
      if (icon.tagName === 'IMG') icon.alt = '';
      else icon.textContent = '';
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDecorativeFlames, { once: true });
  } else {
    initDecorativeFlames();
  }

  const initMissionStatements = () => {
    document.querySelectorAll('.plm-page--o-nas .compact-mission .mission-lines').forEach((list) => {
      list.setAttribute('role', 'list');
      Array.from(list.children).forEach((item) => {
        if (item.tagName === 'P') item.setAttribute('role', 'listitem');
      });
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMissionStatements, { once: true });
  } else {
    initMissionStatements();
  }

  // The values row can also be scrolled with the keyboard on small screens.
  const initValueCards = () => {
    document.querySelectorAll('.plm-page--poznaj-plomyczka .values .value-trail').forEach((trail) => {
      trail.tabIndex = 0;
      trail.setAttribute('role', 'region');
      trail.setAttribute('aria-label', 'Świat wartości Płomyczka');
      trail.querySelectorAll('figure img').forEach((img) => {
        img.alt = '';
      });
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initValueCards, { once: true });
  } else {
    initValueCards();
  }

  // Baza sklepu, np. "/plomyczek/". Wyliczana z adresu, z awaryjną wartością.
  const SHOP = (() => {
    const m = window.location.pathname.match(/^(\/[^/]+\/)/);
    return (m && !/^\/(strona|modules|img|themes)\//.test(m[1])) ? m[1] : '/plomyczek/';
  })();

  // Dodawanie do koszyka z listy ("mała ikonka") nie działało: PrestaShop
  // generował action formularza add-to-cart jako http:// (ustawienie SSL),
  // a strona jest na https — przeglądarka blokowała/przekierowywała POST i
  // koszyk nie dostawał danych ("Error adding. Please go to product detail page").
  // Podbijamy niezabezpieczone adresy tego samego hosta (formularze i linki)
  // na https. Strona i tak serwowana jest po https, więc jest to bezpieczne.
  const upgradeInsecureLinks = (root) => {
    if (window.location.protocol !== 'https:') return;
    const prefix = 'http://' + window.location.host + '/';
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll('form[action^="http://"]').forEach((f) => {
      const a = f.getAttribute('action');
      if (a && a.indexOf(prefix) === 0) f.setAttribute('action', 'https://' + a.slice(7));
    });
    scope.querySelectorAll('a[href^="http://"]').forEach((el) => {
      const h = el.getAttribute('href');
      if (h && h.indexOf(prefix) === 0) el.setAttribute('href', 'https://' + h.slice(7));
    });
  };
  upgradeInsecureLinks();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => upgradeInsecureLinks(), { once: true });
  }

  // Moduł czasem wypisuje wynik zapisu jako sam tekst, bez klasy .alert.
  const markNewsletterMessage = (block) => {
    const email = block.querySelector('input[name="email"]');
    if (email) {
      email.type = 'email';
      email.autocomplete = 'email';
      email.placeholder = 'np. ania@poczta.pl';
      email.required = true;
      if (!email.id) email.id = 'plm-newsletter-email-' + document.querySelectorAll('.plm-newsletter-label').length;
      if (!Array.from(block.querySelectorAll('label')).some((label) => label.htmlFor === email.id)) {
        const label = document.createElement('label');
        label.className = 'plm-newsletter-label';
        label.htmlFor = email.id;
        label.textContent = 'Adres e-mail';
        email.before(label);
      }
    }
    const submit = block.querySelector('[name="submitNewsletter"]');
    if (submit) {
      submit.classList.add('btn-primary');
      if (submit.tagName === 'INPUT') submit.value = 'Zapisz się';
      else submit.textContent = 'Zapisz się';
    }
    const status = block?.querySelector('.block_content form .row > .col-xs-12:nth-child(2)');
    if (!status) return;
    const update = () => {
      const hasMessage = Boolean(status.textContent.trim());
      status.classList.toggle('plm-newsletter-status', hasMessage);
      status.classList.toggle(
        'plm-newsletter-status--error',
        hasMessage && Boolean(status.querySelector('.alert-danger, .alert-warning'))
      );
    };
    update();
    new MutationObserver(update).observe(status, { childList: true, characterData: true, subtree: true });
  };
  const initNewsletterMessages = () => {
    document.querySelectorAll('#blockEmailSubscription_displayHome').forEach(markNewsletterMessage);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNewsletterMessages, { once: true });
  } else {
    initNewsletterMessages();
  }

  // Kontakt korzysta z dokładnie tego samego formularza modułu newslettera co strona główna.
  // Zostawiamy istniejący formularz w HTML jako awaryjny, gdy pobranie modułu się nie powiedzie.
  const wireContactNewsletter = () => {
    if (!document.body || document.body.id !== 'contact') return;
    const target = document.querySelector('.kt-join .kt-wrap');
    if (!target) return;

    fetch(SHOP, { credentials: 'same-origin' })
      .then((response) => {
        if (!response.ok) throw new Error('Nie udało się pobrać newslettera.');
        return response.text();
      })
      .then((html) => {
        const source = new DOMParser()
          .parseFromString(html, 'text/html')
          .querySelector('#blockEmailSubscription_displayHome');
        if (!source || !source.querySelector('form')) return;
        target.replaceChildren(document.importNode(source, true));
        target.closest('.kt-join')?.classList.add('kt-join--native');
        markNewsletterMessage(target.querySelector('#blockEmailSubscription_displayHome'));
        wireNewsletterNoRedirect(target);
      })
      .catch(() => {});
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireContactNewsletter, { once: true });
  } else {
    wireContactNewsletter();
  }

  // Formularz newslettera na stronie kontakt kopiujemy ze strony głównej, więc
  // jego action prowadzi na stronę główną – natywna wysyłka przeładowywała stronę
  // i przenosiła użytkownika na główną. Wysyłamy ten sam formularz do ukrytej
  // ramki (iframe): request trafia na stronę główną, gdzie moduł przetwarza zapis,
  // a użytkownik zostaje na kontakcie. Po zapisie pokazujemy komunikat w miejscu.
  const wireNewsletterNoRedirect = (scope) => {
    const block = scope.querySelector('#blockEmailSubscription_displayHome');
    const form = block && block.querySelector('form');
    if (!form || form.__plmNoRedirect) return;
    form.__plmNoRedirect = true;

    const frame = document.createElement('iframe');
    frame.name = 'plm-nl-frame-' + Date.now();
    frame.setAttribute('aria-hidden', 'true');
    frame.tabIndex = -1;
    frame.style.cssText = 'position:absolute;left:-9999px;width:0;height:0;border:0;';
    document.body.appendChild(frame);
    form.target = frame.name;

    // Usuwamy fragment (#blockEmailSubscription_displayHome) z action — przy
    // wysyłce do ramki powodował przeskok strony do kotwicy po załadowaniu ramki.
    const action = form.getAttribute('action') || '';
    if (action.indexOf('#') > -1) form.setAttribute('action', action.split('#')[0]);

    // Styl ramki ustawiamy inline, żeby komunikat był zawsze wyraźny i w ramce
    // niezależnie od tego, czy nowy plik CSS zdążył się wgrać (element tworzy JS).
    const styleMessage = (msg, isError) => {
      msg.style.cssText = [
        'margin:16px 0 0',
        'padding:13px 16px',
        'border-radius:10px',
        'border:2px solid ' + (isError ? '#d9534f' : '#8bbf4d'),
        'background:#ffffff',
        'color:' + (isError ? '#9a2b23' : '#2f5218'),
        'font-size:14px',
        'line-height:1.45',
        'font-weight:600',
        'box-shadow:0 2px 8px rgba(0,0,0,.06)'
      ].join(';');
    };
    const showMessage = (text, isError) => {
      let msg = block.querySelector('.plm-nl-msg');
      if (!msg) {
        msg = document.createElement('p');
        msg.className = 'plm-nl-msg';
        msg.setAttribute('role', 'status');
        block.appendChild(msg);
      }
      msg.textContent = text;
      styleMessage(msg, isError);
    };

    form.addEventListener('submit', () => {
      // Walidacja natywna (required + type=email) wyłapie puste/błędne adresy
      // zanim zdarzenie submit się odpali, więc tu adres jest już poprawny.
      // Zapamiętujemy pozycję scrolla i przywracamy ją po załadowaniu ramki,
      // żeby strona nie przeskakiwała (zabezpieczenie na wszelki wypadek).
      const sx = window.scrollX;
      const sy = window.scrollY;
      frame.addEventListener('load', () => {
        window.scrollTo(sx, sy);
        let text = 'Dziękujemy! Zapisaliśmy Twój adres — sprawdź skrzynkę.';
        let isError = false;
        try {
          const doc = frame.contentDocument;
          const alert = doc && doc.querySelector(
            '#blockEmailSubscription_displayHome .alert, ' +
            '#blockEmailSubscription_displayHome p[class*="alert"]'
          );
          if (alert && alert.textContent.trim()) {
            text = alert.textContent.replace(/\s+/g, ' ').trim();
            isError = /alert-danger|alert-error/.test(alert.className);
          }
        } catch (e) { /* brak dostępu do ramki – zostaw komunikat domyślny */ }
        showMessage(text, isError);
        if (!isError) form.reset();
      }, { once: true });
    });
  };

  // Przycisk na stronie głównej prowadzi do opisu spotkań autorskich.
  const wireHomeMeetings = () => {
    if (!document.body || document.body.id !== 'index') return;
    const link = document.querySelector('.inspiration-w a[href$="/kontakt"]');
    if (!link || link.textContent.trim() !== 'Dowiedz się więcej') return;
    link.href = SHOP + 'strona/2-spotkania-autorskie';
    link.classList.add('plm-home-meetings-link');
    link.removeAttribute('style');
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireHomeMeetings, { once: true });
  } else {
    wireHomeMeetings();
  }

  const wireCharacterJoin = () => {
    if (!document.body || !document.querySelector('.plm-page--poznaj-plomyczka')) return;
    const actions = document.querySelectorAll('#plom-join .actions a');
    if (!actions.length) return;
    actions[0].href = SHOP + 'sklep';
    // Żaden z przycisków nie otwiera się w nowej karcie.
    actions.forEach((link) => {
      link.removeAttribute('target');
      link.removeAttribute('rel');
    });
  };

  const normalizePlomyczekQuote = () => {
    const root = document.querySelector('main') || document.body;
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !/inny nie znaczy gorszy/i.test(node.nodeValue)) continue;
      node.nodeValue = node.nodeValue
        .replace(/(inny nie znaczy gorszy)\./gi, '$1')
        .replace(/(inny nie znaczy gorszy)([”"»])\./gi, '$1$2');
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireCharacterJoin, { once: true });
    document.addEventListener('DOMContentLoaded', normalizePlomyczekQuote, { once: true });
  } else {
    wireCharacterJoin();
    normalizePlomyczekQuote();
  }

  // Motyw oznacza pusty koszyk jako inactive i nie tworzy klikalnego linku.
  // Nagłówek koszyka prowadzi do natywnej strony koszyka także na mobile.
  const wireHeaderCart = () => {
    const destination = SHOP + 'koszyk?action=show';
    const selector = '.blockcart.cart-preview .header';
    document.querySelectorAll(selector).forEach((header) => {
      header.setAttribute('role', 'link');
      header.setAttribute('tabindex', '0');
      header.setAttribute('aria-label', 'Przejdź do koszyka');
    });
    document.addEventListener('click', (event) => {
      if (!event.target.closest(selector)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      window.location.assign(destination);
    }, true);
    document.addEventListener('keydown', (event) => {
      if (!event.target.matches(selector)) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      window.location.assign(destination);
    }, true);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireHeaderCart, { once: true });
  } else {
    wireHeaderCart();
  }

  // Spolszczenie napisów w dropdownie koszyka leo (blockcart + leofeature + leoquicklogin)
  // oraz na kafelkach produktów (listing, powiązane, szybki podgląd). Te napisy są
  // zahardkodowane w szablonach modułów, więc podmieniamy tekst tutaj. Dropdown i listy
  // przeładowują się AJAX-em, dlatego powtarzamy przy zmianach.
  const CART_LABELS = [
    ['.cart-dropdow-viewcart', 'Zobacz koszyk'],
    ['.cart-dropdow-checkout', 'Przejdź do kasy'],
    ['.leo-wishlist-button .name-btn-product', 'Dodaj do listy życzeń'],
    ['.leo-compare-button .name-btn-product', 'Porównaj'],
    ['.leoquicklogin-forgotpass', 'Nie pamiętasz hasła?'],
    ['.lql-callregister-action', 'Nie masz konta? Załóż je tutaj'],
    ['.lql-calllogin-action:not(.lql-callreset-action)', 'Zaloguj się'],
    ['.lql-callreset-action', 'Zresetuj hasło'],
    // Przyciski na kafelkach produktów.
    ['.add-to-cart .name-btn-product', 'Dodaj do koszyka'],
    ['.leo-bt-cart-content', 'Dodaj do koszyka'],
    ['.quick-view .name-btn-product', 'Podgląd'],
    ['.leo-quickview-bt-content', 'Podgląd']
  ];
  const translateCartButtons = () => {
    // Po każdym przerysowaniu listy/koszyka podbij też ewentualne nowe
    // formularze add-to-cart z http:// na https:// (patrz upgradeInsecureLinks).
    upgradeInsecureLinks();
    CART_LABELS.forEach(([sel, label]) => {
      document.querySelectorAll(sel).forEach((el) => {
        if (el.textContent.trim() !== label) el.textContent = label;
      });
    });
    // Tytuł (tooltip) linku szybkiego podglądu.
    document.querySelectorAll('a.quick-view[title]').forEach((a) => {
      if (/^\s*Quick view\s*$/i.test(a.getAttribute('title') || '')) {
        a.setAttribute('title', 'Podgląd');
      }
    });
    // "I agree to the terms." – zgoda w formularzu szybkiego logowania.
    document
      .querySelectorAll('.form-control-label a, .leoquicklogin a, [class*="lql"] a')
      .forEach((a) => {
        if (/^\s*I agree to the terms\.?\s*$/i.test(a.textContent)) {
          a.textContent = 'Akceptuję regulamin.';
        }
      });
  };
  translateCartButtons();
  // Zdarzenia PrestaShop: przebudowa koszyka oraz listy produktów (filtry, sort, strony).
  if (window.prestashop && typeof window.prestashop.on === 'function') {
    window.prestashop.on('updatedCart', translateCartButtons);
    window.prestashop.on('updateProductList', translateCartButtons);
    window.prestashop.on('updatedProductList', translateCartButtons);
  }
  // Zapas: obserwuj zmiany w kontenerze koszyka na wypadek przerysowania bez zdarzenia.
  const cartRoot =
    document.querySelector('#_desktop_cart') ||
    document.querySelector('.blockcart.cart-preview') ||
    document.body;
  if (cartRoot && window.MutationObserver) {
    let pending = false;
    const obs = new MutationObserver(() => {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(() => {
        pending = false;
        translateCartButtons();
      });
    });
    obs.observe(cartRoot.parentNode || cartRoot, { childList: true, subtree: true });
  }

  const buildMessage = (form) =>
    Array.from(new FormData(form))
      .filter(([, v]) => ('' + v).trim().length)
      .map(([k, v]) => k + ': ' + v)
      .join('\n');

  // Placeholdery wg nazwy pola (zgodnie z projektem Figma).
  const PLACEHOLDERS = {
    'Szkoła / przedszkole': 'Nazwa placówki',
    'Miasto': 'Miejscowość',
    'Osoba kontaktowa': 'Imię i nazwisko',
    'Adres e-mail': 'E-mail osoby kontaktowej',
    'Liczba dzieci': 'Podaj liczbę dzieci',
    'Proponowany termin': 'dd.mm.rrrr'
  };

  // Dostosowanie wyglądu i treści formularza do projektu.
  const decorateForm = (form) => {
    if (form.__plmDecorated) return;
    form.__plmDecorated = true;

    // 1. Placeholdery (pola typu date mają natywny format – pomijamy).
    form.querySelectorAll('input, textarea').forEach((field) => {
      if (field.type === 'checkbox' || field.type === 'radio' || field.type === 'date') return;
      const ph = PLACEHOLDERS[field.name];
      if (ph && !field.placeholder) field.placeholder = ph;
    });

    const button = form.querySelector('button[type="submit"]');

    // 2. Etykieta przycisku wysyłki (zachowujemy ikonę strzałki).
    if (button) {
      let replaced = false;
      button.childNodes.forEach((node) => {
        if (!replaced && node.nodeType === 3 && node.textContent.trim()) {
          node.textContent = 'Wyślij zgłoszenie ';
          replaced = true;
        }
      });
      if (!replaced) button.insertBefore(document.createTextNode('Wyślij zgłoszenie '), button.firstChild);
    }

    // Participation requires the actual campaign rules and controller details.
    if (form.closest('.plm-page--czytamy-plomyczka')) {
      const page = form.closest('.plm-page--czytamy-plomyczka');
      const config = (key) => form.dataset[key] || page.dataset[key] || '';
      const validUrl = (value) => {
        try {
          const url = new URL(value, location.href);
          return value && /^https?:$/.test(url.protocol) && !/regulamin-sklepu/i.test(url.pathname) ? url.href : '';
        } catch { return ''; }
      };
      const rules = validUrl(config('plmRulesUrl'));
      const privacy = validUrl(config('plmPrivacyUrl'));
      const controller = config('plmController');
      const oldConsent = form.querySelector('.plm-consent');
      if (oldConsent) oldConsent.remove();
      const info = document.createElement('p');
      info.className = 'plm-form-disclosure';
      if (rules && privacy && controller) {
        info.append(document.createTextNode('Administratorem danych jest ' + controller + '. '));
        const privacyLink = document.createElement('a');
        privacyLink.href = privacy;
        privacyLink.textContent = 'Informacje o przetwarzaniu danych';
        info.append(privacyLink);
        const consent = document.createElement('label');
        consent.className = 'plm-consent';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = 'Akceptacja regulaminu akcji';
        checkbox.value = 'Tak';
        checkbox.required = true;
        const link = document.createElement('a');
        link.href = rules;
        link.textContent = 'regulamin akcji';
        consent.append(checkbox, document.createTextNode(' Akceptuję '), link, document.createTextNode('.'));
        if (button) button.before(info, consent);
        else form.append(info, consent);
      } else {
        info.textContent = 'Zapisy zostaną udostępnione po opublikowaniu regulaminu akcji i informacji o przetwarzaniu danych.';
        if (button) { button.before(info); button.disabled = true; }
        else form.append(info);
        form.addEventListener('submit', (event) => { event.preventDefault(); event.stopImmediatePropagation(); }, true);
      }
      form.querySelectorAll('input').forEach((field) => {
        if (field.type !== 'date' && field.name !== 'Proponowany termin') return;
        field.type = 'text';
        field.removeAttribute('min');
        field.removeAttribute('max');
        field.placeholder = 'Kiedy czytacie? Np. w marcu, podczas zajęć w bibliotece';
        const label = Array.from(form.querySelectorAll('label')).find((el) =>
          (field.id && el.htmlFor === field.id) || el.contains(field));
        if (label) {
          if (label.contains(field)) {
            Array.from(label.childNodes).filter((node) => node.nodeType === 3).forEach((node) => node.remove());
            label.prepend(document.createTextNode('Kiedy czytacie?'));
          } else label.textContent = 'Kiedy czytacie?';
        }
        field.setAttribute('aria-label', 'Kiedy czytacie?');
      });
    }

    // 4. Usuwamy notkę o programie pocztowym (zgłoszenie wysyła się na stronie).
    const root = form.closest('section') || form.parentNode;
    const note = root && root.querySelector('.form-note');
    if (note) note.remove();
  };

  // Never substitute shop terms for campaign rules.
  const wireRegulamin = () => {
    document.querySelectorAll('.plm-page--czytamy-plomyczka .partners').forEach((sec) => {
      const configured = sec.closest('.plm-page')?.dataset.plmRulesUrl || document.getElementById('plm-signup')?.dataset.plmRulesUrl;
      let rulesUrl = '';
      try {
        const url = new URL(configured, location.href);
        if (configured && /^https?:$/.test(url.protocol) && !/regulamin-sklepu/i.test(url.pathname)) rulesUrl = url.href;
      } catch { /* Missing campaign document. */ }
      sec.querySelectorAll('a[href*="regulamin-sklepu"]').forEach((link) => {
        if (rulesUrl) { link.href = rulesUrl; return; }
        const message = document.createElement('span');
        message.textContent = 'Regulamin akcji zostanie opublikowany przed rozpoczęciem zapisów.';
        link.replaceWith(message);
      });
      if (!rulesUrl) return;
      sec.querySelectorAll('p, span, small, a').forEach((el) => {
        if (/Dokument jeszcze niedost/i.test(el.textContent) && !el.querySelector('a')) {
          // Podtytuł wg projektu (jeśli brak w HTML bloku).
          if (!sec.querySelector('.plm-regulamin-sub')) {
            const sub = document.createElement('p');
            sub.className = 'plm-regulamin-sub';
            sub.textContent = 'Zasady udziału w #czytamyPłomyczka.';
            el.parentNode.insertBefore(sub, el);
          }
          const link = document.createElement('a');
          link.href = rulesUrl;
          link.target = '_blank';
          link.rel = 'noopener';
          link.className = 'plm-regulamin-link';
          link.textContent = 'Pobierz regulamin (PDF)';
          el.textContent = '';
          el.appendChild(link);
        }
      });
    });
  };
  wireRegulamin();

  const forms = document.querySelectorAll(
    '.plm-page form[data-plm-contact], .plm-page form[data-plm-mailto]'
  );

  forms.forEach((form) => {
    if (form.__plmBound) return;
    form.__plmBound = true;

    decorateForm(form);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (form.reportValidity && !form.reportValidity()) return;

      const status = form.querySelector('[role="status"]');
      const button = form.querySelector('button[type="submit"]');
      const emailField = form.querySelector('input[type="email"]');
      const from = emailField ? (emailField.value || '').trim() : '';
      const subject = form.dataset.plmSubject || 'Wiadomość ze strony';
      const idContact = form.dataset.plmContact || '';
      const fallbackMail = form.dataset.plmMailfallback || form.dataset.plmMailto || '';
      let message = buildMessage(form);
      if (message.length < 12) message += '\nZgłoszenie ze strony.';

      const openMail = () => {
        window.location.href =
          'mailto:' + fallbackMail +
          '?subject=' + encodeURIComponent(subject) +
          '&body=' + encodeURIComponent(message);
        if (status) {
          status.textContent =
            'Nie udało się wysłać automatycznie – przygotowaliśmy wiadomość w Twojej poczcie. Jeśli program się nie otworzył, napisz bezpośrednio: ' +
            fallbackMail;
        }
        if (button) button.disabled = false;
      };

      // Brak przypisanego działu → klasyczny wariant mailto.
      if (!idContact) {
        openMail();
        return;
      }

      // Wysyłka przez natywny moduł kontaktowy PrestaShop.
      if (status) status.textContent = 'Wysyłanie…';
      if (button) button.disabled = true;

      fetch(SHOP + 'kontakt', { credentials: 'same-origin' })
        .then((response) => response.text())
        .then((html) => {
          const tokenField = new DOMParser()
            .parseFromString(html, 'text/html')
            .querySelector('input[name="token"]');
          if (!tokenField) throw new Error('Brak tokenu formularza kontaktowego.');

          const data = new FormData();
          data.append('id_contact', idContact);
          data.append('from', from);
          data.append('subject', subject);
          data.append('message', message);
          data.append('url', '');
          data.append('token', tokenField.value);
          data.append('submitMessage', '1');

          return fetch(SHOP + 'kontakt', {
            method: 'POST',
            body: data,
            credentials: 'same-origin',
          });
        })
        .then((response) => response.text())
        .then((responseHtml) => {
          const ok = /alert-success|pomyślnie wysłana|została wysłana/i.test(responseHtml);
          if (ok) {
            if (status) {
              status.textContent =
                'Dziękujemy! Zgłoszenie zostało wysłane. Odpowiemy najszybciej, jak to możliwe.';
            }
            if (form.reset) form.reset();
            if (button) button.disabled = false;
          } else {
            openMail();
          }
        })
        .catch(() => openMail());
    });
  });
})();

/* v2.0.26 — download the editable scenario from a local Blob; its server URL returns 403. */
(() => {
  const initScenarioDownload = () => {
    const link = document.querySelector('.plm-page--do-pobrania a[href$="poznajemy-emocje-scenariusz.docx"]');
    if (!link) return;
    const encoded = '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';
    const bytes = Uint8Array.from(atob(encoded), (char) => char.charCodeAt(0));
    const blob = new Blob([bytes], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = 'poznajemy-emocje-scenariusz.docx';
    window.addEventListener('pagehide', () => URL.revokeObjectURL(url), { once: true });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScenarioDownload, { once: true });
  } else {
    initScenarioDownload();
  }
})();

/* v2.0.37 — show the white navigation bar when scrolling upward. */
(() => {
  const initScrollHeader = () => {
    const header = document.querySelector('#header');
    const bar = header?.querySelector('.header-top');
    if (!header || !bar || !document.body) return;

    const body = document.body;
    let headerHeight = 0;
    let lastY = Math.max(0, window.scrollY);
    let distance = 0;
    let lastDirection = 0;
    let queued = false;

    const measure = () => {
      headerHeight = Math.ceil(bar.offsetHeight);
      body.style.setProperty('--plm-scroll-header-height', `${headerHeight}px`);
      if (body.id !== 'index') {
        header.style.minHeight = `${headerHeight}px`;
      }
    };

    const update = () => {
      queued = false;
      const y = Math.max(0, window.scrollY);
      const change = y - lastY;
      lastY = y;

      // Keep the fixed bar in place until the original header reaches
      // the same viewport position. Releasing it earlier causes a jump.
      if (y <= 1) {
        body.classList.remove('plm-scroll-header', 'plm-scroll-header--ready', 'plm-scroll-header--visible');
        distance = 0;
        lastDirection = 0;
        return;
      }

      if (!body.classList.contains('plm-scroll-header')) {
        if (y <= Math.max(headerHeight * 2, 180)) return;
        body.classList.add('plm-scroll-header');
        // Establish the off-screen fixed position before enabling its transition.
        void bar.offsetHeight;
        body.classList.add('plm-scroll-header--ready');
      }
      if (Math.abs(change) < 2) return;

      const direction = Math.sign(change);
      distance = direction === lastDirection ? distance + Math.abs(change) : Math.abs(change);
      lastDirection = direction;

      if (distance >= 12) {
        body.classList.toggle('plm-scroll-header--visible', direction < 0);
        distance = 0;
      }
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    };

    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      measure();
      onScroll();
    }, { passive: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollHeader, { once: true });
  } else {
    initScrollHeader();
  }
})();

/* Page Builder may render the home section links as plain text links. */
(() => {
  const styleHomeSectionActions = () => {
    const home = document.querySelector('body#index #content');
    if (!home) return;

    for (const block of home.querySelectorAll('.title-w')) {
      const title = block.querySelector('.title_block')?.textContent.trim() ?? '';
      const blog = /^(?:blog\b|najnowsze wpisy\b)/i.test(title);
      if (blog) block.classList.add('plm-blog-heading');
      if (blog || /^wszystkie książki\b/i.test(title)) block.classList.add('plm-no-title-rule');
    }

    for (const link of home.querySelectorAll('a')) {
      const label = link.textContent.trim().replace(/\s+/g, ' ').toLocaleLowerCase('pl');
      if (!['wszystkie książki', 'blog', 'wszystkie wpisy', 'zobacz wszystkie wpisy', 'pokaż więcej wpisów'].includes(label)) continue;
      link.classList.add('plm-section-action');
      const parent = link.parentElement;
      if (parent?.matches('p, .blog-viewall, .block_content') && parent.children.length === 1) {
        parent.classList.add('plm-section-action-parent');
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', styleHomeSectionActions, { once: true });
  } else {
    styleHomeSectionActions();
  }
})();

/* Keep social navigation in the header and the custom footer. */
(() => {
 const init=()=>{
  document.querySelector('#back-top a')?.setAttribute('aria-label','Wróć na górę strony');
  const host=document.querySelector('#header .top-right-header'); if(!host)return;
  let social=host.querySelector('.block-social');
  if(!social){const source=document.querySelector('#footer .block-social');if(source){social=source.cloneNode(true);host.append(social);}}
  if(!social)return;
  social.setAttribute('role','navigation');social.setAttribute('aria-label','Media społecznościowe');
  social.querySelectorAll('a').forEach(link=>{link.setAttribute('aria-label',(link.textContent.trim()||link.title)+' — otwiera się w nowej karcie');link.rel='noopener noreferrer';});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Keep the native Leo menu and add keyboard and focus handling. */
(() => {
  const initMobileMenu = () => {
    const header = document.getElementById('header');
    const nav = header?.querySelector('.leo-megamenu[data-megamenu-id]');
    const trigger = nav?.querySelector('.navbar-header .navbar-toggler');
    const inlinePanel = nav?.querySelector('.leo-top-menu');
    if (!nav || !trigger || !inlinePanel) return;

    const mobile = window.matchMedia('(max-width: 991px)');
    const canvasMode = nav.classList.contains('enable-canvas');
    const id = nav.dataset.megamenuId;
    let openPanel = null;
    let closeControl = null;

    const restoreFocus = () => {
      if (mobile.matches && trigger.getClientRects().length) trigger.focus({ preventScroll: true });
    };

    const sync = () => {
      const panel = canvasMode
        ? Array.from(document.querySelectorAll('body > .off-canvas-nav-megamenu')).find(item => item.dataset.megamenuId === id)
        : inlinePanel;
      if (!panel) return;

      const expanded = mobile.matches && (canvasMode
        ? document.body.classList.contains('off-canvas-active') && panel.classList.contains('active')
        : panel.matches('.in, .show'));

      trigger.setAttribute('aria-expanded', String(expanded));
      panel.id ||= 'plm-mobile-menu-' + id;
      trigger.setAttribute('aria-controls', panel.id);
      trigger.setAttribute('aria-label', 'Otwórz menu');

      if (canvasMode) {
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Menu główne');
        panel.setAttribute('aria-modal', 'true');
        closeControl = panel.querySelector('.off-canvas-button-megamenu');
        if (closeControl && !closeControl.hasAttribute('role')) {
          closeControl.setAttribute('role', 'button');
          closeControl.tabIndex = 0;
          closeControl.textContent = 'Zamknij menu';
        }
      } else {
        closeControl = panel.querySelector('.plm-mobile-menu-close');
        if (!closeControl) {
          closeControl = document.createElement('button');
          closeControl.type = 'button';
          closeControl.className = 'plm-mobile-menu-close';
          closeControl.textContent = 'Zamknij menu';
          closeControl.addEventListener('click', () => trigger.click());
          panel.prepend(closeControl);
        }
      }

      if (expanded && openPanel !== panel) {
        openPanel = panel;
        closeControl?.focus({ preventScroll: true });
      } else if (!expanded && openPanel) {
        openPanel = null;
        restoreFocus();
      }
    };

    document.addEventListener('keydown', event => {
      if (!openPanel) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        if (closeControl) closeControl.click();
        else trigger.click();
        return;
      }

      if (canvasMode && event.target === closeControl && ['Enter', ' '].includes(event.key)) {
        event.preventDefault();
        closeControl.click();
        return;
      }

      if (!canvasMode || event.key !== 'Tab') return;
      const items = Array.from(openPanel.querySelectorAll('a[href], button, [tabindex]'))
        .filter(item => item.tabIndex >= 0 && !item.disabled && item.getClientRects().length);
      const first = items[0];
      const last = items.at(-1);
      if (!first) return;

      if (!openPanel.contains(document.activeElement) ||
          (event.shiftKey && document.activeElement === first) ||
          (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    });

    const observer = new MutationObserver(sync);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'], childList: true });
    observer.observe(inlinePanel, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('click', event => {
      if (event.target instanceof Element && event.target.closest('#header .navbar-toggler')) {
        queueMicrotask(sync);
      }
    }, true);
    mobile.addEventListener('change', sync);
    sync();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileMenu, { once: true });
  } else {
    initMobileMenu();
  }
})();

/* Simplify small, unfiltered categories without changing the saved view preference. */
(() => {
  const initSmallCatalog = () => {
    if (document.body.id !== 'category') return;
    const main = document.getElementById('main');
    if (!main) return;

    let normalizedList = null;
    const update = () => {
      const list = main.querySelector('#js-product-list .product_list');
      const cards = Array.from(list?.querySelectorAll(':scope > .row > .ajax_block_product') ?? []);
      const compact = cards.length > 0 && cards.length <= 5 &&
        !main.querySelector('#js-product-list .pagination .page-list a:not(.disabled), #js-active-search-filters .filter-block') &&
        !new URLSearchParams(location.search).get('q');

      if (normalizedList && (!compact || normalizedList !== list)) {
        normalizedList.classList.add('list');
        normalizedList.classList.remove('grid');
        normalizedList = null;
      }
      document.body.classList.toggle('plm-compact-catalog', compact);
      if (!compact) {
        main.querySelector('.plm-catalog-intro')?.remove();
        return;
      }

      if (list.classList.contains('list')) {
        normalizedList = list;
        list.classList.remove('list');
        list.classList.add('grid');
      }

      let containsPack = false;
      for (const card of cards) {
        const title = card.querySelector('.product-title a, .product-name a, .product-title, .product-name');
        const label = [title?.textContent, title?.getAttribute('title'), title?.getAttribute('href')].join(' ');
        const isPack = /(?:^|[^\p{L}])pakiet(?:u|y|ów)?(?=$|[^\p{L}])/iu.test(label);
        card.classList.toggle('plm-catalog-pack', isPack);
        containsPack ||= isPack;
      }

      const header = main.querySelector('#js-product-list-header');
      if (!header || header.querySelector('#category-description')?.textContent.trim() ||
          header.querySelector('.plm-catalog-intro')) return;

      const intro = document.createElement('p');
      intro.className = 'plm-catalog-intro';
      intro.textContent = containsPack
        ? 'Wybierz książkę o Płomyczku albo poznaj całą serię w pakiecie.'
        : 'Wybierz książkę i poznaj świat Płomyczka.';
      header.append(intro);
    };

    const observer = new MutationObserver(records => {
      if (records.some(record => record.target.matches?.('.product_list, #js-active-search-filters') ||
          record.type === 'childList' && Array.from([...record.addedNodes, ...record.removedNodes]).some(
            node => node.nodeType === 1 && (node.matches('#js-product-list, #js-active-search-filters, .product_list, .ajax_block_product')
              || node.querySelector('#js-product-list, #js-active-search-filters, .product_list, .ajax_block_product'))
          ))) update();
    });
    observer.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    update();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSmallCatalog, { once: true });
  } else {
    initSmallCatalog();
  }
})();

/* v2.0.98: responsive product order; move real nodes and preserve desktop positions. */
(() => {
 const init=()=>{
  if(document.body.id!=='product')return;
  const main=document.querySelector('#main'),media=matchMedia('(max-width: 767px)'),moved=new Map();
  const move=(node,host)=>{if(!node||node.parentElement===host)return;if(!moved.has(node)){const marker=document.createComment('plm original position');node.before(marker);moved.set(node,marker);}host.append(node);};
  const update=()=>{
   if(!main)return;
   if(!media.matches){moved.forEach((marker,node)=>{if(marker.isConnected&&node.isConnected)marker.replaceWith(node);else marker.remove();});moved.clear();main.querySelector('.plm-mobile-product-heading')?.remove();const pack=main.querySelector('.product-pack'),buy=main.querySelector('.product-add-to-cart');if(pack&&buy&&!pack.querySelector('input,select,textarea,button'))buy.after(pack);return;}
   const title=main.querySelector('h1'),gallery=main.querySelector('#content .images-container')?.closest('[class*="col-"]'),row=gallery?.parentElement;
   if(!title||!row)return;
   let heading=row.querySelector(':scope > .plm-mobile-product-heading');
   if(!heading){heading=document.createElement('div');heading.className='plm-mobile-product-heading';}
   if(gallery.nextElementSibling!==heading)gallery.after(heading);
   const pack=main.querySelector('.product-pack'),summary=main.querySelector('.left-part, .product-information');
   if(pack&&summary&&!pack.querySelector('input,select,textarea,button'))move(pack,summary);
   move(title,heading);move(main.querySelector('.product-prices'),heading);
   if(!main.querySelector('.product-customization'))move(main.querySelector('.product-actions'),heading);
  };
  update();media.addEventListener('change',update);if(window.prestashop?.on)window.prestashop.on('updatedProduct',update);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
/* Highlight short excerpts in place while keeping the original review text. */
(() => {
  const highlightReviews = () => {
    const excerpts = /Franio słuchał z ogromnym zainteresowaniem|łzy płynęły nam po twarzy|zawsze wyczekiwanym gościem/iu;
    const reviews = document.querySelectorAll([
      'body#index #content .testimonial .descript',
      '.plm-page--opinie .opinion-row .opening',
      '.plm-page--spotkania-autorskie .opinion-card blockquote'
    ].join(', '));

    reviews.forEach(review => {
      if (review.querySelector('.plm-review-excerpt')) return;
      const walker = document.createTreeWalker(review, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const text = walker.currentNode;
        const match = excerpts.exec(text.data);
        if (!match) continue;

        const excerpt = document.createElement('span');
        excerpt.className = 'plm-review-excerpt';
        excerpt.textContent = match[0];
        text.replaceWith(text.data.slice(0, match.index), excerpt, text.data.slice(match.index + match[0].length));
        break;
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', highlightReviews, { once: true });
  } else {
    highlightReviews();
  }
})();

/* Visible, keyboard-accessible navigation for Owl 1, used by this theme. */
(() => {
 const init=()=>{
  document.querySelectorAll('.owl-carousel').forEach(carousel=>{
   if(carousel.dataset.plmNavigation)return;carousel.dataset.plmNavigation='true';
   const controls=document.createElement('div'),prev=document.createElement('button'),next=document.createElement('button'),status=document.createElement('span');
   controls.className='plm-carousel-navigation';prev.type=next.type='button';prev.className='plm-carousel-previous';next.className='plm-carousel-next';
   prev.setAttribute('aria-label','Poprzednie elementy');next.setAttribute('aria-label','Następne elementy');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');
   if(carousel.id){prev.setAttribute('aria-controls',carousel.id);next.setAttribute('aria-controls',carousel.id);}
   controls.append(prev,status,next);carousel.after(controls);
   const update=()=>{const items=Array.from(carousel.querySelectorAll('.owl-item:not(.cloned)')),active=items.filter(e=>e.classList.contains('active')),first=items.indexOf(active[0]),last=items.indexOf(active[active.length-1]);controls.hidden=!items.length||active.length>=items.length;status.textContent=first<0?items.length+' elementów':(first+1)+(last>first?'–'+(last+1):'')+' z '+items.length;};
   prev.addEventListener('click',()=>window.jQuery?.(carousel).trigger('owl.prev'));next.addEventListener('click',()=>window.jQuery?.(carousel).trigger('owl.next'));
   new MutationObserver(update).observe(carousel,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});window.addEventListener('resize',update);update();
  });
  const header=document.querySelector('body#category #js-product-list-header');
  if(header&&!document.querySelector('body#category #main h1')){const title=document.createElement('h1');title.className='plm-catalog-title';title.textContent='Książki Płomyczka';header.prepend(title);}
  document.querySelectorAll('.product-miniature').forEach(card=>{const title=card.querySelector('.product-title a, .product-name a'),full=card.querySelector('.product-thumbnail img, .thumbnail img')?.alt?.trim();if(title&&full&&/(?:\.\.\.|…)$/.test(title.textContent.trim()))title.textContent=full;});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
/* #CzytamyPlomyczka - independent of the legacy mailto handler */
(() => {
  function initSignup() {
    const form = document.getElementById('plm-signup');
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    const field = name => form.elements.namedItem(name);
    const type = field('participant');
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const label = form.querySelector('#plm-name-label');
    const sync = () => {
      const family = type.value === 'family';
      label.textContent = family ? 'Imię i nazwisko' : 'Nazwa placówki lub organizacji';
      field('applicant').autocomplete = family ? 'name' : 'organization';
      field('contact').disabled = family;
      field('contact').required = !family;
      form.querySelector('#plm-contact-person').hidden = family;
    };
    type.addEventListener('change', sync);
    sync();
    const controller = form.dataset.plmController?.trim();
    const rules = form.dataset.plmRulesUrl?.trim();
    const privacy = form.querySelector('#plm-privacy');
    const department = form.dataset.plmDepartment;
    let active = false;
    let busy = false;
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!active || busy) return;
      sync();
      for (const key of ['applicant','town','contact']) field(key).value = field(key).value.trim();
      if (!form.reportValidity() || !field('rules').checked || !field('psgdpr_consent_checkbox').checked) return;
      const subject = 'Zgłoszenie do #CzytamyPłomyczka';
      const lines = [subject, 'Rodzaj uczestnika: ' + type.selectedOptions[0].textContent,
        label.textContent + ': ' + field('applicant').value, 'Miejscowość: ' + field('town').value];
      if (!field('contact').disabled) lines.push('Osoba kontaktowa: ' + field('contact').value);
      if (field('participants').value) lines.push('Liczba uczestników: ' + field('participants').value);
      if (field('notes').value.trim()) lines.push('Dodatkowe informacje: ' + field('notes').value.trim());
      lines.push('Akceptacja regulaminu akcji: tak', 'Zgoda na przetwarzanie danych: tak');
      const data = new FormData();
      for (const [key, value] of Object.entries({
        id_contact: department, from: field('email').value, subject, message: lines.join('\n'),
        url: '', psgdpr_consent_checkbox: '1', submitMessage: '1'
      })) data.set(key, value);
      busy = true;
      button.disabled = true;
      status.textContent = 'Wysyłamy zgłoszenie…';
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 30000);
      const request = async options => {
        const response = await fetch(form.action, { credentials: 'same-origin', mode: 'same-origin',
          signal: abort.signal, cache: 'no-store', ...options });
        if (!response.ok) throw Error('HTTP');
        return new DOMParser().parseFromString(await response.text(), 'text/html');
      };
      try {
        const contact = await request();
        const token = contact.querySelector('form.kt-contact-native input[name="token"]')?.value;
        if (!token) throw Error('token');
        data.set('token', token);
        const result = await request({ method: 'POST', body: data });
        if (result.querySelector('.kt-alert.err, .alert-danger') ||
            !result.querySelector('.kt-alert.ok, #main .contact-form .alert-success')) throw Error('response');
        form.reset();
        sync();
        status.textContent = 'Dziękujemy! Przyjęliśmy zgłoszenie do akcji #CzytamyPłomyczka.';
      } catch {
        status.textContent = 'Nie udało się potwierdzić przyjęcia zgłoszenia. Sprawdź dane lub skontaktuj się z nami pod adresem wydawnictwo@zagorami.com.pl.';
      } finally {
        clearTimeout(timer);
        busy = false;
        button.disabled = false;
      }
    });
    if (!controller || !rules || !privacy?.getAttribute('href') || !/^\d+$/.test(department)) return;
    let url;
    try { url = new URL(rules, location.href); } catch { return; }
    if (!/^https?:$/.test(url.protocol) || /regulamin-sklepu/i.test(url.pathname)) return;
    form.querySelector('#plm-controller').textContent = 'Administratorem danych jest ' + controller + '.';
    form.querySelector('#plm-rules').href = url.href;
    form.querySelector('#plm-agreements').hidden = false;
    status.textContent = '';
    active = true;
    button.disabled = false;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSignup, { once: true });
  else initSignup();
})();

/* Polish storefront labels, including checkout fragments loaded via AJAX. */
(() => {
  const normalize = text => text.replace(/\s+/g, ' ').trim().toLowerCase();
  const dictionary = entries => new Map(Object.entries(entries).map(([key, value]) => [normalize(key), value]));
  const labels = dictionary({
    'The personal data you provide is used to answer queries, process orders or allow access to specific information. You have the right to modify and delete all the personal information found in the "My Account" page.':
      'Podane dane osobowe wykorzystujemy do udzielania odpowiedzi na pytania, realizacji zamówień lub zapewniania dostępu do określonych informacji. Masz prawo zmienić i usunąć wszystkie swoje dane osobowe dostępne w sekcji „Moje konto”.',
    'Add to Wishlist': 'Dodaj do ulubionych',
    'Add to Compare': 'Dodaj do porównania',
    'Compare': 'Porównaj',
    'Quick view': 'Szybki podgląd',
    'Add to cart': 'Dodaj do koszyka',
    'Security policy': 'Zasady bezpieczeństwa',
    'Delivery policy': 'Zasady dostawy',
    'Return policy': 'Zasady zwrotów',
    '(edit with the Customer Reassurance module)': '',
    'Reviews': 'Opinie',
    'Rating': 'Ocena',
    'No customer reviews for the moment.': 'Ten produkt nie ma jeszcze opinii.',
    'Toggle navigation': 'Rozwiń lub zwiń menu',
    'Close': 'Zamknij'
  });
  const account = dictionary({
    'Existing Account Login': 'Logowanie',
    'Login to your account': 'Zaloguj się do swojego konta',
    'Email Address': 'Adres e-mail',
    'First Name': 'Imię',
    'Last Name': 'Nazwisko',
    'Password': 'Hasło',
    'Remember Me': 'Zapamiętaj mnie',
    'Forgot Password': 'Nie pamiętasz hasła?',
    'Login': 'Zaloguj się',
    'No account? Create one here': 'Nie masz konta? Zarejestruj się',
    'Reset Password': 'Zresetuj hasło',
    'New Account Register': 'Rejestracja',
    'I agree to the terms.': 'Akceptuję regulamin.',
    'Sign up for our newsletter': 'Zapisz się do newslettera',
    'Create an Account': 'Utwórz konto',
    'Already have an account?': 'Masz już konto?',
    'Log in instead': 'Zaloguj się',
    'Or': 'lub'
  });
  const attrs = ['title', 'aria-label', 'placeholder', 'data-original-title'];
  const skip = 'script,style,noscript,textarea,code,pre,[contenteditable],.material-icons,.review,.opinion-card';
  function translate(el, text) {
    const key = normalize(text);
    const value = labels.get(key) ?? (account.has(key) && el.closest('.leo-quicklogin-form') ? account.get(key) : undefined);
    return value === undefined ? text : text.replace(text.trim(), value);
  }
  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const el = node.parentElement;
      if (!el || !node.data.trim() || el.closest(skip)) return;
      const next = translate(el, node.data);
      if (next !== node.data) node.data = next;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches(skip)) return;
    for (const attr of attrs) {
      const text = node.getAttribute(attr);
      if (!text) continue;
      const next = translate(node, text);
      if (next !== text) node.setAttribute(attr, next);
    }
    node.childNodes.forEach(visit);
  }
  function start() {
    if (document.documentElement.lang && !/^pl\b/i.test(document.documentElement.lang)) return;
    visit(document.body);
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'childList') record.addedNodes.forEach(visit);
        else visit(record.target);
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributeFilter: attrs });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
